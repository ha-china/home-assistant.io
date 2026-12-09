---
description: 默认配置集成会为 Home Assistant 设置一组默认的集成。
ha_release: 0.88
ha_domain: default_config
---

此{% term integration %}是一个元集成，用于配置 Home Assistant 加载的一组默认集成。将加载以下集成：

- [Assist pipeline](/home-assistant/integrations/assist_pipeline/)（`assist_pipeline`）
- [Bluetooth](/home-assistant/integrations/bluetooth/)（`bluetooth`）
- [Conversation](/home-assistant/integrations/conversation/)（`conversation`）
- [DHCP discovery](/home-assistant/integrations/dhcp/)（`dhcp`）
- [Energy](/home-assistant/integrations/energy/)（`energy`）
- [File](/home-assistant/integrations/file/)（`file`）
- [Go2rtc](/home-assistant/integrations/go2rtc/)（`go2rtc`）
- [History](/home-assistant/integrations/history/)（`history`）
- [Home Assistant Alerts](/home-assistant/integrations/homeassistant_alerts/)（`homeassistant_alerts`）
- [Home Assistant Link](/home-assistant/integrations/cloud/)（`cloud`）
- [Activity](/home-assistant/integrations/logbook/)（`logbook`）
- [Media source](/home-assistant/integrations/media_source/)（`media_source`）
- [Mobile app support](/home-assistant/integrations/mobile_app/)（`mobile_app`）
- [My Home Assistant](/home-assistant/integrations/my/)（`my`）
- [Simple Service Discovery Protocol (SSDP)](/home-assistant/integrations/ssdp/)（`ssdp`）
- [Stream](/home-assistant/integrations/stream/)（`stream`）
- [Sun](/home-assistant/integrations/sun/)（`sun`）
- [Usage Prediction](/home-assistant/integrations/usage_prediction/)（`usage_prediction`）
- [USB](/home-assistant/integrations/usb/)（`usb`）
- [Webhooks](/home-assistant/integrations/webhook/)（`webhook`）
- [Zero-configuration networking (zeroconf)](/home-assistant/integrations/zeroconf/)（`zeroconf`）

## 配置

要将此集成接入 Home Assistant，请在您的{% term "`configuration.yaml`" %}文件中添加以下部分：

```yaml
# Example configuration.yaml entry
default_config:
```
