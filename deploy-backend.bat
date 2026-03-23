@echo off
cd /d "d:\Conninter-Healthcare-website\apps\backend"
"C:\Program Files (x86)\Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd" builds submit --config cloudbuild.yaml .
