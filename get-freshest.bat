@echo off
"C:\Program Files (x86)\Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd" logging read "resource.labels.service_name=conninter-backend" --limit=20 --freshness=5m --format=json > d:\Conninter-Healthcare-website\logs_fresh.json
