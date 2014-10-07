pkill node
node server &
sleep 1
johnnys-webview http://localhost:9000/html/index.html 400 500 $@ &
