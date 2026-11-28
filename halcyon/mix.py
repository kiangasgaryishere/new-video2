from pathlib import Path
import subprocess
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt
from scipy.ndimage import gaussian_filter1d

sr = 48000
raw = subprocess.check_output(['ffmpeg','-v','error','-i','narration.mp3','-f','f32le','-ac','1','-ar',str(sr),'-'])
voice = np.frombuffer(raw, '<f4')
music = np.zeros((len(voice),2))
foley = np.zeros_like(music)
rng = np.random.default_rng(320)
def put(bus, time, wave, pan=0):
    start = round(time*sr)
    length = min(len(wave),len(bus)-start)
    if length > 0:
        bus[start:start+length] += wave[:length,None]*np.sqrt([(1-pan)/2,(1+pan)/2])
def note(freq,dur,amp,decay):
    t = np.arange(round(sr*dur))/sr
    phase = 2*np.pi*freq*t
    return amp*(np.sin(phase)+.32*np.sin(2*phase)*np.exp(-3*t)+.18*np.sin(3*phase)*np.exp(-5*t))*(1-np.exp(-70*t))*np.exp(-decay*t)*np.minimum(1,(dur-t)*12)
def brush(dur,lo,hi):
    t=np.arange(round(sr*dur))/sr
    hiss=sosfilt(butter(3,[lo,hi],btype='bandpass',fs=sr,output='sos'),rng.normal(size=len(t)))
    return hiss*np.sin(np.pi*t/dur)**2
# A lilting three-beat motif returns with the photograph at the end.
beat=.57
for bar,start in enumerate(np.arange(3.8,60.1,3*beat)):
    if 25.4 < start < 26.6 or 49.6 < start < 51.2:
        continue
    bass,chord=[(130.81,[329.63,392,493.88]),(110,[261.63,329.63,392]),(87.31,[261.63,349.23,440]),(98,[246.94,293.66,392])][bar%4]
    put(music,start,note(bass,.94,.087,3.8),-.14)
    for k,hz in enumerate(chord):
        put(music,start+beat+k*.085,note(hz,1.0,.032,4),.23)
for tm in [.05,.14,60.89]:
    put(foley,tm,brush(.045,480,6200)*.26,-.08)
put(foley,.11,note(225,.12,.09,25),.05)
for tm in [2.51,3.75,9,15.7,20.8,26.1,30.4,37,40.7,43.8,46.75,50,53.3,57.4]:
    put(foley,tm,brush(.42,500,4200)*.073,.21)
for tm in [6.8,11.3,17.2,42.2,54.4]:
    for delay in [0,.16]:
        t=np.arange(int(.13*sr))/sr
        put(foley,tm+delay,.026*np.sin(2*np.pi*(1930*t+1400*t*t))*np.sin(np.pi*t/.13)**2,-.44)
for tm in [26.9,28.32,50.55,52.02]:
    put(foley,tm,note(850,.24,.05,16),.38)
for tm, dur, lo, hi, level in [
    (6.15,.63,160,1450,.13), (11.91,.45,680,4300,.13),
    (23.39,.59,230,1900,.11), (34.23,.62,430,3100,.10),
    (55.35,.66,380,2600,.083),
]:
    put(foley,tm,brush(dur,lo,hi)*level,.14)
env=gaussian_filter1d(abs(voice)[::240],14)
duck=np.interp(np.arange(len(voice)),np.arange(len(env))*240,np.clip(1-env*13,.32,1))
sf.write('/tmp/halcyon-mix.wav',.88*voice[:,None]+music*duck[:,None]+foley,sr,subtype='PCM_24')
