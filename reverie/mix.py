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
beat=.49
for bar,start in enumerate(np.arange(2.9,43.1,3*beat)):
    if 4.9<start<6.8 or 32.3<start<33.8: continue
    root,chord=[(146.83,[293.66,349.23,440,523.25]),(98,[293.66,392,493.88]),(130.81,[261.63,329.63,392,493.88]),(110,[277.18,329.63,440])][bar%4]
    put(music,start,note(root,.84,.090,4),-.2)
    for j in (1,2):
        for k,hz in enumerate(chord):
            put(music,start+beat*j+.02*k,note(hz,.78,.024,4.2),.22)
        put(music,start+beat*j,brush(.17,2300,6400)*.023,-.42)
for tm in [.11,43.53]:
    put(foley,tm,note(1815,.32,.068,16)+note(2830,.32,.027,22),.16)
for tm in [.46,1.1,1.79,2.48,5.83,14.54,25.95,28.77,32.24,35.4,40.7]:
    put(foley,tm,.045*brush(.26,1600,6800),-.18)
for tm in [5.9,7.2,9.75,27.5,34.05,38.7]:
    put(foley,tm,.046*brush(.65,350,3700),.28)
# First blink, glass harmonics, pencil folds, passing carriage and floating whale.
for tm,hz in [(0.015,760),(.19,1190),(.37,1670),(26.02,990),(35.44,740)]:
    put(foley,tm,note(hz,.55,.10,8),.1)
for tm,dur,lo,hi,amp,pan in [(.03,.37,260,2000,.16,-.2),(2.65,.46,750,3600,.09,.3),(27.32,.32,1500,5900,.14,-.25),(28.52,.34,1200,4800,.10,.3),(30.25,1.65,100,1400,.17,-.35),(31.25,1.3,200,1700,.12,.45),(33.86,.8,180,1900,.10,.2)]:
    put(foley,tm,amp*brush(dur,lo,hi),pan)
# Build the inward sweep under the end of the hook, then let the city breathe.
put(foley,2.27,brush(1.26,150,2150)*.14,-.08)
put(foley,3.42,note(146.83,.68,.065,6),.05)
for cut in [14.12,20.62,27.28,30.18,33.84,39.5]:
    put(foley,cut-.32,brush(.48,600,3800)*.075,-.20)
put(foley,15.0,note(245,.15,.083,25),.16)
env=gaussian_filter1d(abs(voice)[::240],14)
duck=np.interp(np.arange(len(voice)),np.arange(len(env))*240,np.clip(1-env*13,.32,1))
mix=.88*voice[:,None]+music*duck[:,None]+foley
sf.write('/tmp/reverie-mix.wav',mix, sr,subtype='PCM_24')
