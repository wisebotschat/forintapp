# Android APK build

WebView obal okolo samostatnej verzie appky (assets/index.html – celá appka
vrátane OCR enginu v jednom súbore, vzniká z web verzie zabalením
tesseract-wasm + eng.traineddata ako gzip+base64).

Postup buildu (bez Android Studia, len aapt2 + javac + dx + apksigner):

    aapt2 compile --dir res -o compiled.flata
    aapt2 link -o base.apk --manifest AndroidManifest.xml \
        -I framework-res.apk -A assets \
        --min-sdk-version 24 --target-sdk-version 34 compiled.flata
    javac --release 8 -classpath android-all.jar -d classes src/**/*.java
    java -cp dx.jar com.android.dx.command.Main --dex --output=classes.dex classes/
    zip -j base.apk classes.dex
    zipalign -f 4 base.apk aligned.apk
    apksigner sign --ks debug.keystore --out ForintEuro.apk aligned.apk

Kamera vo WebView: stránka sa servíruje cez odchytávané
https://appassets.androidplatform.net (zabezpečený kontext pre getUserMedia),
onPermissionRequest deleguje na systémové povolenie CAMERA.
