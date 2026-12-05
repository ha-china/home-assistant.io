---
description: 在 Home Assistant 中集成 QVR Pro 的说明。
ha_release: 0.107
ha_domain: qvr_pro
related:
  - docs: /docs/configuration/
    title: 配置文件
---

[QVR Pro](https://www.qnap.com/en/software/qvr-pro) 允许您在 QNAP NAS 上创建独立且可扩展的监控环境。`qvr_pro` 集成允许您在 Home Assistant 中查看您的 QVR Pro 通道。

目前，此集成仅支持摄像头。

## 配置

要启用 QVR Pro 集成，请将以下内容添加到您的
{% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
qvr_pro:
  host: YOUR_HOST
  username: YOUR_USERNAME
  password: YOUR_PASSWORD
```

{% configuration %}
host:
  description: 可访问 QVR Pro 的 IP 地址。
  required: true
  type: string
username:
  description: 用于访问您的 QVR 账户的用户名。
  required: true
  type: string
password:
  description: 用于访问您的 QVR 账户的密码。
  required: true
  type: string
port:
  description: QVR 接受连接的端口。
  required: false
  default: 8080
  type: integer
exclude_channels:
  description: 要排除的通道编号列表，以逗号分隔。
  required: false
  type: list
{% endconfiguration %}

启用 QVR Pro 摄像头平台后，默认会添加所有 QVR Pro 通道。如果您希望排除特定通道不在 Home Assistant 中显示，请参阅 `exclude_channels`。

{% important %}
QVR Pro 用户必须拥有 Surveillance Management（监控管理）权限。
{% endimportant %}

{% include integrations/actions.md %}

## QVR Pro 自动化示例

通过录制动作，Home Assistant 可以决定您的 QVR Pro 服务器何时进行录制。

{% include docs/paste_yaml_tip.md %}

### 自动化：检测到移动时录制车道

一旦移动传感器检测到移动，立即开始在 QVR Pro 服务器上录制车道摄像头。

- **触发器**：状态改变
  - **实体**：车道移动（`binary_sensor.driveway_motion`）
  - **到**：已检测
- **动作**：QVR Pro: Start record
  - **GUID**：`YOUR_CHANNEL_GUID`

{% details "检测到移动时录制的 YAML 示例" %}

{% example %}
automation: |
  alias: "Record the driveway when motion is detected"
  triggers:
    - trigger: state
      entity_id: binary_sensor.driveway_motion
      to: "on"
  actions:
    - action: qvr_pro.start_record
      data:
        guid: "YOUR_CHANNEL_GUID"
{% endexample %}

{% enddetails %}

### 自动化：车道恢复安静时停止录制

当移动传感器连续 2 分钟未检测到移动时，停止录制车道摄像头。

- **触发器**：状态改变
  - **实体**：车道移动（`binary_sensor.driveway_motion`）
  - **到**：已清除
  - **持续至少**：2 分钟
- **动作**：QVR Pro: Stop record
  - **GUID**：`YOUR_CHANNEL_GUID`

{% details "恢复安静时停止录制的 YAML 示例" %}

{% example %}
automation: |
  alias: "Stop recording when the driveway is quiet"
  triggers:
    - trigger: state
      entity_id: binary_sensor.driveway_motion
      to: "off"
      for:
        minutes: 2
  actions:
    - action: qvr_pro.stop_record
      data:
        guid: "YOUR_CHANNEL_GUID"
{% endexample %}

{% enddetails %}
