---
description: 将 uptime 传感器集成到 Home Assistant 的说明。
ha_release: 0.56
ha_domain: uptime
---

**Uptime** {% term integration %}（集成）提供一个传感器，用于存储 Home Assistant 上次启动的日期和时间。这对于重启后需要不同行为的自动化非常有用，例如，避免在设备仍处于上线过程中时触发动作。

{% include integrations/config_flow.md %}

## 支持的功能

### 传感器

- **Uptime**
  - **描述**：Home Assistant 上次启动的日期和时间。
  - **设备类别**：时间戳。状态是一个 UTC 日期时间。

传感器值在启动时设置一次，直到 Home Assistant 再次重启之前不会改变。

## 示例

### 在重启后跳过自动化

您可以在条件中使用 uptime 传感器，以防止自动化在 Home Assistant 启动后的最初几分钟内运行。这可以避免在设备和集成仍在初始化时出现误触发。

```yaml
conditions:
  - condition: template
    value_template: >
      {{
        now() - as_datetime(states('sensor.uptime'))
        > timedelta(minutes=5)
      }}
```

此条件仅在 Home Assistant 已运行超过 5 分钟时才会通过。

## 数据更新

传感器值在 Home Assistant 启动时设置一次，之后不会被轮询或更新。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
