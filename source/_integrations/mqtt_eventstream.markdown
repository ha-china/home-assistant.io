---
description: 在 Home Assistant 中设置 MQTT Eventstream 的说明。
ha_release: 0.11
ha_domain: mqtt_eventstream
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**MQTT Eventstream** {% term integration %} 通过 MQTT 连接两个 Home Assistant 实例。

## 配置

要将 MQTT Eventstream 集成到 Home Assistant 中，请将以下部分添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
mqtt_eventstream:
  publish_topic: MyServerName
  subscribe_topic: OtherHaServerName
```

{% configuration %}
publish_topic:
  description: 用于发布本地事件的主题。
  required: false
  type: string
subscribe_topic:
  description: 用于从远程服务器接收事件的主题。
  required: false
  type: string
ignore_event:
  description: 不会通过 MQTT 发送的[事件](/home-assistant/docs/configuration/events/)列表。
  required: false
  type: list
{% endconfiguration %}

## 多个实例

通过在父实例上订阅通配符主题，可以将来自多个实例的事件聚合到一个父实例中。

```yaml
# Example parent instance configuration.yaml entry
mqtt_eventstream:
  publish_topic: parent/topic
  subscribe_topic: child/#
  ignore_event:
    - call_service
    - state_changed
```

在多实例设置中，每个子实例都会发布到自己的主题。

```yaml
# Example child instance configuration.yaml entry
mqtt_eventstream:
  publish_topic: child/upstairs
  subscribe_topic: parent/topic
```

```yaml
# Example child instance configuration.yaml entry
mqtt_eventstream:
  publish_topic: child/downstairs
  subscribe_topic: parent/topic
```
