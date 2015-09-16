mkfifo pipeline
cat pipeline &
sleep 2
echo "Hello World!" > pipeline
