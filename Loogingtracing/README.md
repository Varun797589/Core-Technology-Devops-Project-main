# Observability Stack

## Overview
This project sets up a complete observability stack for monitoring microservices. It includes:

- **Logging**: Loki + Promtail
- **Metrics**: Prometheus
- **Dashboard**: Grafana
- **Alerting**: Alertmanager
- **Tracing**: Jaeger

## Folder Structure
```
Loogingtracing/
├── docker-compose.yml
├── prometheus/
├── loki/
├── promtail/
├── grafana/
├── alertmanager/
├── jaeger/
├── services/
└── README.md
```

## Run Instructions
1. Ensure Docker Desktop is installed and running.
2. Navigate to the project directory.
3. Run the stack:
   ```bash
   docker-compose up --build
   ```
4. Access the services:
   - Prometheus: [http://localhost:9090](http://localhost:9090)
   - Loki: [http://localhost:3100](http://localhost:3100)
   - Grafana: [http://localhost:3000](http://localhost:3000)
   - Alertmanager: [http://localhost:9093](http://localhost:9093)
   - Jaeger: [http://localhost:16686](http://localhost:16686)

## Debugging Guide
### Common Issues
- **Port Conflicts**: Ensure no other services are running on the same ports.
- **ARM Compatibility**: Use ARM64-compatible images for Apple Silicon.
- **Container Not Starting**: Check logs using:
  ```bash
  docker logs <container_name>
  ```

### Missing Logs
- Verify Promtail configuration.
- Check if log files exist in `/var/log`.

### Missing Metrics
- Ensure `/metrics` endpoint is accessible for all services.
- Check Prometheus scrape targets.

### Missing Traces
- Verify Jaeger configuration.
- Ensure services emit tracing spans.

## Simulating Failures
1. **Service Crash**:
   ```bash
   docker stop user-service
   ```
   Verify alerts in Alertmanager.

2. **High Traffic**:
   Use [k6](https://k6.io/) for load testing.

3. **Log Flood**:
   Generate excessive logs in services.

4. **Slow API**:
   Add artificial delays in service routes.

## Pre-configured Dashboards
- **Service Health**: Monitors HTTP request duration.
- **API Latency**: Tracks latency across services.
- **Error Tracking**: Displays error rates.

---

This setup is production-ready and tailored for macOS (Apple Silicon).