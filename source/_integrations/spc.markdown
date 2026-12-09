---
description: 在 Home Assistant 中设置 Vanderbilt SPC 设备的说明。
ha_release: 0.47
ha_domain: spc
related:
  - docs: /docs/configuration/
    title: 配置文件
---

Home Assistant 支持集成您的 [Vanderbilt SPC](https://www.spcsupportinfo.com/SPCConnectPro/) 报警面板以及任何连接的运动、门磁、烟雾和技术传感器。

与 SPC 的集成通过一个名为 [SPC Web Gateway](https://www.lundix.se/smarta-losningar/) 的第三方 API 网关完成，该网关必须安装并配置在您网络中的某处。

目前 Home Assistant 支持以下设备类型：

- [报警](#alarm)
- [二进制传感器](#binary-sensor)

Home Assistant 需要知道在哪里可以找到 SPC Web Gateway 的 API 端点，要配置此项，请将以下部分添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
spc:
  api_url: API_URL
  ws_url: WS_URL
```

{% configuration %}
api_url:
  description: SPC Web Gateway 命令 REST API 的 URL，例如 `http://<ip>:8088`。
  required: true
  type: string
ws_url:
  description: SPC Web Gateway WebSocket 的 URL，例如 `ws://<ip>:8088/ws/spc`。
  required: true
  type: string
{% endconfiguration %}


## 报警

`spc` 报警控制面板平台允许您控制您的 [Vanderbilt SPC](https://www.spcsupportinfo.com/SPCConnectPro/) 报警系统。

`changed_by` 属性使您能够在[自动化](/home-assistant/getting-started/automation/)中根据布防/撤防报警的人员执行不同的动作。

```yaml
automation:
  - alias: "Alarm status changed"
    triggers:
      - trigger: state
        entity_id: alarm_control_panel.alarm_1
    actions:
      - action: notify.notify
        data:
          message: >
            Alarm changed from {{ trigger.from_state.state }}
            to {{ trigger.to_state.state }}
            by {{ trigger.to_state.attributes.changed_by }}
```

## 二进制传感器

`spc` 平台允许您在 Home Assistant 中从 [Vanderbilt SPC](https://www.spcsupportinfo.com/SPCConnectPro/) 二进制传感器获取数据。

请查看[类型/类别](/home-assistant/integrations/binary_sensor/)列表，以了解您的区域（zone）可能的可视化效果。目前支持运动、烟雾、门磁和技术传感器。

提示：在 SPC 中，技术区域可用于跟踪（例如）输出的状态。SPC 固件从 3.11 版本开始支持虚拟区域。您可以将虚拟区域设置为技术区域，并将其链接到控制输出的映射键。
