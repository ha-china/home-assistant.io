---
description: 在 Home Assistant 中集成 Garages Amsterdam 的说明。
ha_release: 2021.6
ha_domain: garages_amsterdam
---

**Garages Amsterdam** {% term integration %} 使用阿姆斯特丹市政府提供的 API，来测量荷兰阿姆斯特丹停车库的使用情况。您可以通过多次添加该集成（integration）来跟踪多个停车库。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Garage name:
  description: 您要监控的停车库名称。
{% endconfiguration_basic %}

## 数据更新

该集成将每 10 分钟轮询一次阿姆斯特丹的 API，以更新 Home Assistant 中的数据。

### 传感器

当您添加一个停车库时，默认情况下会在您的配置中创建 4 个传感器（sensor）：

- **Free space long** - 供持卡人或预留车位使用的空闲停车位数量
- **Free space short** - 供常规付费停车使用的空闲停车位数量
- **Long capacity** - 供持卡人或预留车位使用的停车位总数
- **Short capacity** - 供常规付费停车使用的停车位总数

{% note %}
某些停车库没有长期停车位，在这种情况下，将不会创建 2 个特定的 **Long** 传感器。
{% endnote %}

### 二进制传感器

每个停车库还有一个二进制传感器（binary sensor），用于指示 API 提供的数据是否存在问题。当其显示为 `ok` 时，一切正常。如果状态变为 `problem`，则上游数据可能不是最新的或不可靠，并且将保持此状态，直到有新数据传入。

## 示例

### 自动化：停车位不足时采取行动

此示例在短期停车位少于 25 个时发送通知。

```yaml
alias: "Parking garage availability is low"
triggers:
  - trigger: numeric_state
    entity_id: sensor.garage_free_space_short
    below: 25
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: "Fewer than 25 short-term parking spaces are available."
```

### 自动化：车库数据出现问题时采取行动

此示例在车库数据问题传感器打开时发送通知。

```yaml
alias: "Parking garage data problem"
triggers:
  - trigger: state
    entity_id: binary_sensor.garage_data_problem
    to: "on"
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: "The parking garage data may be outdated or unreliable."
```

## 移除集成

您可以按照默认的移除流程移除每个停车库实例。

{% include integrations/remove_device_service.md %}
