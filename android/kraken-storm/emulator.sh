#!/bin/bash
# Installs the test APK on an emulator, opens it in Russian and English, takes screenshots, collects crashes.
cd "$(dirname "$0")"; mkdir -p out; P=org.orbstudio.krakenstorm.beta
adb install -r app/build/outputs/apk/debug/app-debug.apk 2>&1 | tee out/install.txt
adb shell pm grant $P android.permission.POST_NOTIFICATIONS
adb logcat -c
for L in en-US ru-RU; do
  adb shell cmd locale set-app-locales $P --locales $L
  adb shell am force-stop $P; adb shell am start -W -n $P/org.orbstudio.krakenstorm.MainActivity; sleep 12
  adb exec-out screencap -p > out/app_$L.png
  adb shell input swipe 500 1900 500 300 300; sleep 3
  adb exec-out screencap -p > out/app_${L}_2.png
done
# tap NAME PATTERN: finds a control by its text and taps it
tap(){ adb shell uiautomator dump /sdcard/u.xml >/dev/null 2>&1; adb pull /sdcard/u.xml out/ui_$1.xml >/dev/null
  XY=$(python3 - "out/ui_$1.xml" "$2" <<'PY'
import re,sys
s=open(sys.argv[1]).read()
for n in re.findall(r'<node [^>]*>',s):
    t=re.search(r' text="([^"]*)"',n)[1]
    if re.search(sys.argv[2],t,re.I):
        a,b,c,d=map(int,re.search(r'bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"',n).groups()); print((a+c)//2,(b+d)//2); break
PY
)
  echo "tap $1: $XY" >> out/taps.txt; [ -n "$XY" ] && adb shell input tap $XY; }
for i in 1 2 3; do adb shell input swipe 500 1900 500 300 300; sleep 1; done
tap test 'Проверить сигнал'; sleep 1; adb shell input keyevent SLEEP; sleep 11; adb shell dumpsys power | grep -m1 mWakefulness= > out/locked.txt; adb shell dumpsys notification --noredact | grep -A25 "pkg=$P" | head -80 > out/notification_locked.txt; adb shell input keyevent WAKEUP; adb shell wm dismiss-keyguard; sleep 2; adb exec-out screencap -p > out/app_alert.png
adb shell dumpsys notification --noredact | grep -A25 "pkg=$P" | head -80 > out/notification.txt
adb shell dumpsys vibrator_manager | grep -B2 -A4 "$P" | head -40 > out/vibration.txt
sleep 6
tap pin 'Добавить большой'; sleep 4; adb exec-out screencap -p > out/pin.png
tap pin2 'add to home|add automatically|добавить'; sleep 4
adb shell input keyevent HOME; sleep 5
for i in 1 2 3; do adb exec-out screencap -p > out/home_$i.png; sleep 1; done
adb logcat -d | grep -E "KrakenStorm:|FATAL|E AndroidRuntime|WidgetHostView" > out/logcat.txt
true
