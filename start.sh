echo "Welcome to Kindly OS!"
echo "Stopping already running processes"
./stop.sh
node app &
echo "Main server started"
node sample-app/server 5000 &
echo "Sample application started"
echo "Sleeping 3 seconds"
sleep 3
echo "Opening chromium-browser on localhost:3000"
chromium-browser --app="http://localhost:3000" &
sleep 3
devilspie
echo "Devilspie daemon started."
