#!/bin/bash
# Installs the test APK on an emulator, opens it in Russian and English, takes screenshots, collects crashes.
cd "$(dirname "$0")"; mkdir -p out; P=org.orbstudio.krakenstorm
adb install -r app/build/outputs/apk/debug/app-debug.apk
adb shell pm grant $P android.permission.POST_NOTIFICATIONS
adb logcat -c
for L in ru-RU en-US; do
  adb shell cmd locale set-app-locales $P --locales $L
  adb shell am force-stop $P; adb shell am start -W -n $P/.MainActivity; sleep 12
  adb exec-out screencap -p > out/app_$L.png
  adb shell input swipe 500 1900 500 300 300; sleep 3
  adb exec-out screencap -p > out/app_${L}_2.png
done
adb shell uiautomator dump /sdcard/u.xml >/dev/null; adb pull /sdcard/u.xml out/ui.xml
# the test-alert button
XY=$(python3 - <<'PY'
import re
s=open('out/ui.xml').read()
m=re.search(r'text="Test the storm alert"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"',s)
print((int(m[1])+int(m[3]))//2,(int(m[2])+int(m[4]))//2) if m else print("540 1800")
PY
)
adb shell input tap $XY; sleep 1; adb exec-out screencap -p > out/app_alert.png
adb logcat -d | grep -E "KrakenStorm|AndroidRuntime|WM-Worker|FATAL" > out/logcat.txt
adb shell dumpsys jobscheduler | grep -A12 "$P" | head -60 > out/jobs.txt
true
