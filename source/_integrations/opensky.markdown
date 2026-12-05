---
description: 将 OpenSky Network 集成到 Home Assistant 的说明。
ha_release: 0.43
ha_domain: opensky
---

**OpenSky** {% term integration %} 集成可用于跟踪指定区域内的上空航班。它使用来自 [OpenSky Network](https://opensky-network.org/) 公共 API 的众包数据。当航班进入或离开所定义的区域时，它还会触发 Home Assistant 事件。

{% include integrations/config_flow.md %}

{% configuration_basic %}
location:
  description: 要跟踪的区域位置及以米为单位的半径。默认为家庭位置。
altitude:
  description: 跟踪飞机的最大高度（以米为单位）。不输入（或输入 0）表示跟踪该区域内的所有飞机。
{% endconfiguration_basic %}

## 身份验证

默认情况下，为避免达到 API 限制，每 15 分钟轮询一次。
经过身份验证的用户可以进行更多 API 请求。
您可以在设置集成后添加您的凭据。

## 事件

- **opensky_entry**：当航班进入该区域时触发。
- **opensky_exit**：当航班离开该区域时触发。

这两个事件都有两个共同的属性：

- **sensor**：触发事件的 `opensky` 传感器的名称。
- **callsign**：航班的呼号。

**opensky_entry** 还有 4 个额外的属性：

- **altitude**：航班的高度（以米为单位）。
- **latitude**：航班的纬度（十进制）。
- **longitude**：航班的经度（十进制）。
- **icao24**：飞机应答机的 ICAO 24 位地址。

要使用 [Home Assistant Companion App](https://companion.home-assistant.io/) 接收进入航班的通知，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
automation:
  - alias: "Flight entry notification"
    triggers:
      - trigger: event
        event_type: opensky_entry
    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          message: "Flight entry of {{ trigger.event.data.callsign }}"
```

您还可以使用 icao24 标识获取 OpenSky 网站的直接链接，以查看该航班：

```yaml
automation:
  - alias: "Flight entry notification"
    triggers:
      - trigger: event
        event_type: opensky_entry
    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          message: "Flight entry of {{ trigger.event.data.callsign }}"
          data:
            actions:
              - action: URI
                title: "Track the flight"
                uri: >-
                  https://opensky-network.org/aircraft-profile?icao24={{
                  trigger.event.data.icao24 }}
```
