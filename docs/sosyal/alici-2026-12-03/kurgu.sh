#!/bin/bash
# 3 Aralık alıcı videosu: 9:16, kayıtlar 1080x1920 (kayit/cek.mjs).
set -e
K=kayit; mkdir -p parca
seg(){ out=$1; inp=$2; fx=$3; fy=$4; z0=$5; z1=$6; N=$7; pre=${8:-null}
  Z="($z0+($z1-$z0)*(1-pow(1-on/($N-1),3)))"
  ffmpeg -loglevel error -y $inp -vf "$pre,scale=2160:3840:flags=lanczos,zoompan=z='$Z':x='max(0,min(iw-iw/zoom,$((fx*2))-iw/zoom/2))':y='max(0,min(ih-ih/zoom,$((fy*2))-ih/zoom/2))':d=1:s=1080x1920:fps=30,format=yuv420p" -frames:v $N -r 30 -c:v libx264 -crf 16 parca/$out.mp4
}
still(){ echo "-loop 1 -framerate 30 -i $1"; }
seqi(){ echo "-framerate 30 -start_number $2 -i $1/%04d.png"; }
flash(){ ffmpeg -loglevel error -y -f lavfi -i color=white:s=1080x1920:r=30 -frames:v $2 -pix_fmt yuv420p -c:v libx264 parca/$1.mp4; }
seg k  "$(still kanca.png)"             540 900  1.0 1.06 54
seg a  "$(still $K/a_home/0000.png)"    540 760  1.0 1.12 24
seg b  "$(seqi $K/b_yaz 0)"             540 950  1.05 1.1 40 "setpts=1.3*PTS,fps=30,tpad=stop_mode=clone:stop_duration=0.4"
seg c  "$(seqi $K/c_yukleme 0)"         380 1504 1.6 1.9 12
flash w1 1
seg d  "$(seqi $K/d_sonuc 0)"           540 960  1.0 1.0 30 "setpts=1.35*PTS,fps=30"
seg e  "$(seqi $K/e_sonuc2 0)"          540 960  1.0 1.0 88 "setpts=1.4*PTS,fps=30"
seg g  "$(still kapanis.png)"           540 900  1.06 1.0 60
printf "file '%s'\n" d.mp4 e.mp4 > parca/sonuc.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i parca/sonuc.txt -loop 1 -i bant.png -filter_complex "[1]format=rgba,fade=in:st=0.4:d=0.3:alpha=1[bb];[0][bb]overlay=0:0:shortest=1,format=yuv420p" -c:v libx264 -crf 16 parca/sonuc.mp4
printf "file '%s'\n" k.mp4 a.mp4 b.mp4 c.mp4 w1.mp4 sonuc.mp4 g.mp4 > parca/liste.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i parca/liste.txt -c:v libx264 -crf 18 -pix_fmt yuv420p -movflags +faststart isinn-alici-dikey-sessiz.mp4
ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 isinn-alici-dikey-sessiz.mp4
