#include <ESP8266WiFi.h>
#include <ESP8266WebServer.h>

const char* ssid = "SmartFarm";
const char* password = "12345678";

ESP8266WebServer server(80);

int soilMoisture;
int temperature;
int humidity;
bool irrigation = false;
bool autoMode = true;

void readSensors() {
  soilMoisture = random(30, 80);
  temperature = random(25, 35);
  humidity = random(40, 70);
}

void handleData() {
  readSensors();

  if (autoMode) {
    if (soilMoisture < 40) irrigation = true;
    if (soilMoisture > 50) irrigation = false;
  }

  String json = "{";
  json += "\"soil\":" + String(soilMoisture) + ",";
  json += "\"temperature\":" + String(temperature) + ",";
  json += "\"humidity\":" + String(humidity) + ",";
  json += "\"irrigation\":" + String(irrigation ? "true" : "false") + ",";
  json += "\"autoMode\":" + String(autoMode ? "true" : "false");
  json += "}";

  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.sendHeader("Access-Control-Allow-Methods", "GET");
  server.sendHeader("Access-Control-Allow-Headers", "Content-Type");
  server.send(200, "application/json", json);
}

void handleIrrigationOn() {
  irrigation = true;
  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.send(200, "text/plain", "ON");
}

void handleIrrigationOff() {
  irrigation = false;
  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.send(200, "text/plain", "OFF");
}

void setup() {
  Serial.begin(115200);
  WiFi.softAP(ssid, password);
  server.on("/data", handleData);
  server.on("/on", handleIrrigationOn);
  server.on("/off", handleIrrigationOff);

  // NEW ENDPOINTS (PUT THEM HERE)
  server.on("/autoOn", [](){
    autoMode = true;
    server.sendHeader("Access-Control-Allow-Origin", "*");
    server.send(200,"text/plain","Auto ON");
  });

  server.on("/autoOff", [](){
    autoMode = false;
    server.sendHeader("Access-Control-Allow-Origin", "*");
    server.send(200,"text/plain","Auto OFF");
  });
  server.begin();
}

void loop() {
  server.handleClient();
}