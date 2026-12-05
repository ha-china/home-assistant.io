---
description: 默认配置集成会为 Home Assistant 设置一组默认的集成。
ha_release: 0.88
ha_domain: default_config
---

此{% term integration %}是一个元集成，用于配置 Home Assistant 加载的一组默认集成。将加载以下集成：

- [Assist pipeline](/integrations/assist_pipeline/)（`assist_pipeline`）
- [Bluetooth](/integrations/bluetooth/)（`bluetooth`）
- [Conversation](/integrations/conversation/)（`conversation`）
- [DHCP discovery](/integrations/dhcp/)（`dhcp`）
- [Energy](/integrations/energy/)（`energy`）
- [File](/integrations/file/)（`file`）
- [Go2rtc](/integrations/go2rtc/)（`go2rtc`）
- [History](/integrations/history/)（`history`）
- [Home Assistant Alerts](/integrations/homeassistant_alerts/)（`homeassistant_alerts`）
- [Home Assistant Link](/integrations/cloud/)（`cloud`）
- [Activity](/integrations/logbook/)（`logbook`）
- [Media source](/integrations/media_source/)（`media_source`）
- [Mobile app support](/integrations/mobile_app/)（`mobile_app`）
- [My Home Assistant](/integrations/my/)（`my`）
- [Simple Service Discovery Protocol (SSDP)](/integrations/ssdp/)（`ssdp`）
- [Stream](/integrations/stream/)（`stream`）
- [Sun](/integrations/sun/)（`sun`）
- [Usage Prediction](/integrations/usage_prediction/)（`usage_prediction`）
- [USB](/integrations/usb/)（`usb`）
- [Webhooks](/integrations/webhook/)（`webhook`）
- [Zero-configuration networking (zeroconf)](/integrations/zeroconf/)（`zeroconf`）

## 配置

要将此集成接入 Home Assistant，请在您的{% term "`configuration.yaml`" %}文件中添加以下部分：

```yaml
# Example configuration.yaml entry
default_config:
```
