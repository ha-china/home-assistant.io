---
description: 将 OKOK Scale 集成配置到 Home Assistant 的说明。
ha_release: 2026.11
ha_domain: okok_scale
---

**OKOK Scale** {% term integration %} 允许您将 [OKOK·International App](https://okokapp.com/) 支持的体重秤连接到 Home Assistant。这样您就可以在 Home Assistant 中长期关注自己的体重，在仪表盘上绘制图表，并在自动化中使用每次新的测量数据。

## 使用场景

- 通过仪表盘上的历史图表或统计图表长期跟踪您的体重，无需依赖 OKOK 云端应用。
- 下秤后收到包含您体重的通知。
- 使用模板传感器计算衍生值，例如您的身体质量指数（BMI）。
- 当您称重时触发晨间例程，例如打开浴室灯或启动咖啡机。

## 支持的设备

以下设备已知受该集成支持：

- Tristar WG-2440

其他与 OKOK·International 应用兼容的体重秤也很可能可以使用，只要它们以支持的数据格式之一广播测量数据。请参阅[已知限制](#known-limitations)。

## 前提条件

此集成需要可正常工作的 [Bluetooth](/home-assistant/integrations/bluetooth/) 设置，可以是本地蓝牙适配器或 [ESPHome 蓝牙代理](/home-assistant/integrations/esphome/)。该体重秤由电池供电，仅在唤醒时广播，因此在添加之前请先进行一次测量以确保它处于唤醒状态。

{% include integrations/config_flow.md %}

## 支持的功能

**OKOK Scale** {% term integration %} 提供以下 {% term entities %}。

### 传感器

体重秤提供以下传感器：

- **Weight（体重）**：测得的体重。单位遵循体重秤设置的单位：千克或磅。以英石和磅为单位的测量值会转换为磅，以斤为单位的测量值会转换为千克。
- **Impedance（阻抗）**：测得的身体阻抗，单位为欧姆（Ω）（如果体重秤支持）。需要赤脚站在秤上才能测量此项。
- **Battery（电池）**：体重秤电池电量百分比。
- **Signal strength（信号强度）**：蓝牙信号强度（诊断类，[默认禁用](/home-assistant/docs/configuration/customizing-devices/#disabling-or-enabling-an-entity)）。

{% important %}
电池传感器的更新，以及在不广播阻抗的体重秤上的阻抗传感器更新，需要活动的蓝牙连接和相对较近的距离。如果您使用<a href="/home-assistant/connectivity/bluetooth/#remote-adapters-bluetooth-proxies" target="_blank">蓝牙代理</a>，请确保它支持活动连接。
{% endimportant %}

## 示例

{% include docs/paste_yaml_tip.md %}

### 发送包含体重的通知

当报告的体重发生变化时，此自动化会向您的手机发送通知。如果某次测量值与上一次相同，则不会发送新通知。将 `sensor.okok_scale_2345_weight` 替换为您体重秤的体重传感器实体 ID，将 `notify.mobile_app_your_phone` 替换为您的通知动作。

要在 UI 中创建此自动化，请前往 {% my automations title="**Settings** > **Automations & scenes**" %}，选择 **Create automation**，然后添加：

- **触发器**：**Entity** > **State**，以体重传感器作为实体。
- **动作**：**Notifications** > **Send a notification via mobile_app_your_phone**，消息中包含体重。

{% details "体重通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify weight measurement"
  triggers:
    - trigger: state
      entity_id: sensor.okok_scale_2345_weight
      not_from:
        - unknown
        - unavailable
      not_to:
        - unknown
        - unavailable
  actions:
    - action: notify.mobile_app_your_phone
      data:
        title: "New measurement"
        message: >
          You weigh {{ trigger.to_state.state }}
          {{ trigger.to_state.attributes.unit_of_measurement }}.
{% endexample %}

{% enddetails %}

### 计算您的身体质量指数

此模板传感器根据体重传感器计算您的身体质量指数（BMI）。将 `sensor.okok_scale_2345_weight` 替换为您体重秤的体重传感器实体 ID，将 `1.80` 替换为您以米为单位的身高。此示例要求体重传感器在 Home Assistant 中的单位设置为千克。

要在 UI 中创建此传感器，请前往 {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %}，选择 **Create helper** > **Template** > **Template a sensor**，并在下方 **State template** 中输入模板。

{% details "身体质量指数的模板示例" %}

{% example %}
template: |
  {% set weight = states('sensor.okok_scale_2345_weight') | float(0) %}
  {% set height = 1.80 %}
  {{ (weight / (height ** 2)) | round(1) }}
output: "23.1"
{% endexample %}

{% enddetails %}

## 数据更新

体重秤在唤醒时通过蓝牙广播其测量数据。该集成会监听这些广播（本地推送，Local Push）。

- **Weight（体重）**从广播中读取。测量期间传感器更新的频率取决于您体重秤的数据格式。有些体重秤在体重稳定后将测量标记为最终值，集成仅使用该最终值更新传感器。其他体重秤不将测量标记为最终值，因此传感器可以在读数稳定期间更新多次，最终显示最终体重。
- **Impedance（阻抗）**包含在某些体重秤的广播中。其他体重秤仅通过活动的蓝牙连接提供。当集成检测到体重秤通过连接提供阻抗时，它会在每次测量后连接到体重秤以读取该数据。
- **Battery（电池）**通过活动的蓝牙连接读取：在 Home Assistant 启动后首次发现体重秤时、在通过连接提供阻抗的体重秤每次测量后，以及在其他情况下每天最多读取一次。

在两次测量之间，体重秤会进入休眠并停止广播。此时传感器会保留其最后一个值而不是变为不可用，并被标记为假定状态。

## 已知限制

### 测量可用性

体重秤仅在使用时进行短时间广播，因此只有在您使用体重秤时数值才会更新。根据您体重秤的数据格式，体重传感器在读数稳定期间可能会显示中间值。

### 多用户

测量数据不会与个人关联。如果多人使用同一台体重秤，所有测量数据都会显示在同一个体重传感器上。您可以使用自动化或模板传感器将测量数据分配给个人，例如基于体重范围。

### 身体成分

该集成仅提供原始阻抗。身体脂肪百分比等身体成分数值不会被计算，因为它们取决于身高、年龄和性别等个人数据。

### 蓝牙连接

电池更新，以及在不广播阻抗的体重秤上的阻抗更新，需要范围内支持活动连接的蓝牙适配器或代理。使用仅支持被动模式的适配器时，体重以及广播中包含的阻抗仍然可以更新。

### 电池报告

有些体重秤总是报告 0% 的电池电量。

### 不支持的格式

使用数据格式 10 或 26 广播的体重秤尚不受支持。

## 故障排除

{% details "未发现体重秤" %}

1. 通过进行一次测量，确保体重秤处于唤醒和广播状态。
2. 确保您的体重秤在蓝牙适配器或代理的范围内。
3. 确保 [Bluetooth](/home-assistant/integrations/bluetooth/) 集成已设置并正常工作。

{% enddetails %}

{% details "体重不更新" %}

体重仅在使用体重秤时更新。站上体重秤并等待显示屏上的读数稳定。根据您体重秤的数据格式，传感器会以最终体重更新一次，或在读数稳定期间更新多次。如果传感器完全没有更新，请将体重秤移近您的蓝牙适配器或代理。

{% enddetails %}

{% details "电池或阻抗不更新" %}

电池电量，以及在不广播阻抗的体重秤上的阻抗，需要与体重秤建立活动的蓝牙连接。

- 确保支持活动连接的蓝牙适配器或代理在体重秤的范围内。如果您在日志中看到 **No connectable Bluetooth adapter is in range** 错误，则表示您的所有适配器都无法连接到体重秤。
- 确保 OKOK·International 应用没有同时连接到体重秤。大多数体重秤一次只接受一个连接。
- 对于阻抗测量，请赤脚站在秤上并等待测量完成。

{% enddetails %}

{% details "传感器显示假定状态" %}

这是正常现象。体重秤在测量之间会休眠，因此传感器会保留最后一次测量的值，并被标记为假定状态，直到下一次测量。

{% enddetails %}

{% details "报告问题" %}

如果您的体重秤不受支持或报告错误的数值，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，进行一次测量，并在您的问题中包含调试日志和该集成的[诊断信息](/home-assistant/integrations/diagnostics/)。诊断信息包含体重秤的最后一次蓝牙广播，这有助于为新的数据格式添加支持。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
