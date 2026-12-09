---
description: 关于如何在 Home Assistant 中设置 WebSocket API 的说明。
ha_release: 0.34
ha_domain: websocket_api
---

**Home Assistant WebSocket API** {% term integration %} 集成（integration）会建立一个 WebSocket API，并允许您与无头（headless）运行的 Home Assistant 实例进行交互。此集成依赖于 [`http` 集成](/home-assistant/integrations/http/)。

## 配置

```yaml
# Example configuration.yaml entry
websocket_api:
```

有关使用 WebSocket API 的详细信息，请参阅 [WebSocket API 文档](https://contributors.home-assistant.io/core/internals/websocket-api/)。

## 跟踪当前连接

WebSocket API 提供了一个传感器（sensor），用于跟踪当前连接的客户端数量。您可以通过在配置中添加以下内容来启用它：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: websocket_api
```

这将创建一个名为 `sensor.connected_clients` 的传感器，其值为已连接客户端的总数。
