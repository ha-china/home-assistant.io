---
description: 在 Home Assistant 中设置 NINA 预警的说明。
ha_release: 2022.2
ha_domain: nina
---

[NINA](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Warn-App-NINA/warn-app-nina_node.html) {% term integration %} 集成显示来自德国联邦民众保护与灾害援助局（[Bundesamt für Bevölkerungsschutz und Katastrophenhilfe](https://www.bbk.bund.de/)）的预警。

它会为每个县/市创建预警槽位，当存在预警时状态会变为 Unsafe（不安全）。预警的详细信息通过单独的实体提供。

使用场景：让您的家对官方预警做出反应。例如，当报告发生火灾时，您可以关闭通风系统以防止烟雾进入家中；或者在预计有风暴时关闭天窗。

{% include integrations/config_flow.md %}

{% configuration_basic %}
City/county:
  description: "要接收预警的市/县。为便于搜索进行了分组。"
Maximum warnings:
  description: "每个市/县获取的最大预警数量"
Affected area filter:
  description: "用于根据受影响区域筛选预警的白名单正则表达式。详情见下文。"
Headline blocklist:
  description: "用于根据标题筛选预警的黑名单正则表达式。详情见下文。"
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
City/county:
  description: "要接收预警的市/县。为便于搜索进行了分组。"
Maximum warnings:
  description: "每个市/县获取的最大预警数量"
Affected area filter:
  description: "用于根据受影响区域筛选预警的白名单正则表达式。详情见下文。"
Headline blocklist:
  description: "用于根据标题筛选预警的黑名单正则表达式。详情见下文。"
{% endconfiguration_basic %}

## 筛选器

该集成支持通过正则表达式以两种方式筛选预警。

{% note %}
所有筛选器仅应用于小写文本。
{% endnote %}

### 标题黑名单

此黑名单根据标题筛选预警。换句话说，如果正则表达式匹配到预警的标题，该预警将被**忽略**。

默认值：不匹配任何内容（`/(?!)/`）

#### 示例

忽略包含单词 `corona` 的预警

正则表达式：`.*corona.*` <br>
标题：`corona-verordnung des landes: warnstufe durch landesgesundheitsamt ausgerufen`

### 受影响区域筛选器

此筛选器根据受影响区域对预警进行**白名单**筛选。换句话说，如果正则表达式匹配到该区域，该预警将被**显示**。

默认值：匹配所有内容（`.*`）

#### 示例

仅显示来自 nagold 市的预警。

正则表达式：`.*nagold.*` <br>
区域：`gemeinde oberreichenbach, gemeinde neuweiler, stadt nagold`

## 支持的功能

该集成为每个预警槽位提供以下实体。

### 传感器

- **受影响区域**：
  - **描述**：受预警影响的区域。
  - **备注**：缩短至 250 个字符。要获取所有区域，请使用[获取预警详情](#action-get-warning-details)动作（`nina.get_details`）。
- **过期时间**：
  - **描述**：预警的过期时间戳。
- **标题**：
  - **描述**：预警的标题。
- **更多信息 URL**：
  - **描述**：包含有关预警更多信息的 URL。
- **发送方**：
  - **描述**：预警的发送方。
- **发送时间**：
  - **描述**：预警的传输时间戳。
- **严重程度**：
  - **描述**：预警的严重程度。
  - **选项**：Extreme（极端）、Severe（严重）、Moderate（中等）、Minor（轻微）、Unknown（未知）
- **开始时间**：
  - **描述**：预警的开始时间戳。

### 二进制传感器

- **预警**：
  - **描述**：是否存在预警。
  - **属性**：可用属性如下所列。

### 属性

以下属性可用于预警。

- **属性**：
  - `id`：每条预警的唯一 ID。

## 动作

该集成提供以下动作。

### 动作：获取预警详情

`nina.get_details` 动作用于获取预警的所有详细信息。

- **目标**：NINA 二进制传感器实体
  - **描述**：要获取其建议行动的 NINA 预警二进制传感器。
  - **可选**：否

#### 响应数据

响应数据是一个包含所有预警数据的对象。当没有活动预警时返回 `null`。

```json
{
  {
  "binary_sensor.bad_ditzenbach_goppingen_baden_wurttemberg_warning_1": {
    "headline": "Amtliche WARNUNG vor extremer HITZE",
    "description": "Am Freitag wird eine extreme Wärmebelastung bis zu einer Höhe von 400m erwartet.<br/><br/>Am Samstag wird eine extreme Wärmebelastung bis zu einer Höhe von 600m erwartet.<br/><br/>Heute ist der 9. Tag der Warnsituation in Folge.",
    "sender": "Zentrum für Medizin-Meteorologische Forschung",
    "severity": "Severe",
    "recommended_actions": "Hitzebelastung kann für den menschlichen Körper gefährlich werden und zu einer Vielzahl von gesundheitlichen Problemen führen. Vermeiden Sie nach Möglichkeit die Hitze, trinken Sie ausreichend Wasser und halten Sie die Innenräume kühl.",
    "affected_areas": "Gemeinde Oberreichenbach, Gemeinde Neuweiler, Gemeinde Simmersfeld, Gemeinde Simmozheim, Gemeinde Rohrdorf, Gemeinde Ostelsheim, Gemeinde Egenhausen, Gemeinde Dobel, Gemeinde Schopfloch, Stadt Haiterbach, Gemeinde Gechingen, Gemeinde Wörnersberg, Gemeinde Enzklösterle, Gemeinde Seewald, Gemeinde Waldachtal, Stadt Bonndorf im Schwarzwald, Stadt Engen, Gemeinde Eigeltingen, Mitgliedsgemeinde in Verwaltungsgemeinschaft Pfofeld, Stadt Pappenheim und 229 weitere.",
    "web": "https://dwd.de/warnungen",
    "id": "dwd.2.49.0.0.276.0.DWD.PVW.1782460800000.559ba8f2-38a1-484f-b6e7-1424f85d1441.MUL",
    "sent": "2026-06-26T09:59:50+02:00",
    "start": "2026-06-26T10:00:00+02:00",
    "expires": "2026-06-27T19:00:00+02:00"
  }
}
```

## 示例

{% details "Example usage" %}
{% raw %}

```yaml
alias: "Notify on NINA warning with full affected areas"
description: "When a NINA warning becomes active, fetch the full list of affected areas and send a notification."
triggers:
  - trigger: state
    entity_id: binary_sensor.nina_warning_1
    to: "on"
actions:
  - action: nina.get_details
    target:
      entity_id: binary_sensor.nina_warning_1
    response_variable: warning_data
  - action: notify.mobile_app
    data:
      title: "NINA warning active"
      message: "Affected areas: {{ warning_data['binary_sensor.nina_warning_1']['affected_areas'] }}"
```

{% endraw %}
{% enddetails %}

## 数据更新

该集成每 5 分钟检查一次预警。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
