---
description: Mobile App 集成为移动应用与 Home Assistant 的集成提供了一个通用平台。
ha_release: 0.89
ha_domain: mobile_app
---

**Mobile App** {% term integration %} 集成让 Home Assistant 移动应用能够与 Home Assistant 集成。

如果您计划使用与 Home Assistant 集成的移动应用，我们建议您保持此集成处于启用状态。

如果您是移动应用开发者，请参阅[开发者文档](https://contributors.home-assistant.io/companion/mobile-app-api/)，了解如何基于 mobile app 集成构建您的应用。

## 配置

此集成默认启用，除非您已从配置中禁用或移除了 [`default_config:`](/home-assistant/integrations/default_config/) 行。如果是这种情况，请通过在配置中添加以下内容来手动启用它：

```yaml
# Example configuration.yaml entry
mobile_app:
```

## 使用 Mobile App 的应用

- [Home Assistant for iOS](https://apps.apple.com/app/id1099568401)（官方）
  - [Beta 版本](https://testflight.apple.com/join/1AlPbnLZ)（Testflight）
- [Home Assistant for Android](https://play.google.com/store/apps/details?id=io.homeassistant.companion.android)（官方）
  - [Beta 版本](https://play.google.com/apps/testing/io.homeassistant.companion.android)

## Mobile App 文档

- [Companion 文档](https://companion.home-assistant.io/)
