---
description: 在 Home Assistant 中集成 IMGW-PIB（波兰气象与水资源管理研究所 - 国家研究院）水文服务的说明。
ha_release: 2024.6
ha_domain: imgw_pib
---

**IMGW-PIB** {% term integration "integration 集成" %} 使用来自[气象与水资源管理研究所 - 国家研究院](https://hydro.imgw.pl)的水文数据，展示波兰河流和水库的信息。

使用场景：监测水文警报以保护您的家人和财产免受洪水侵害，或跟踪河流水位以长期了解您所在地区的气候变化。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Hydrological station:
    description: "从可用站点列表中选择一个水文站。"
{% endconfiguration_basic %}

## 支持的功能

**IMGW-PIB** 集成提供以下实体。

### 传感器

- **水位**
  - **描述**：测量点处河流或水库的水位
- **水流量**
  - **描述**：测量点处的河流水流量
  - **备注**：并非所有水文站都提供此数据
- **水温**
  - **描述**：测量点处河流或水库的水温
  - **备注**：并非所有水文站都提供此数据
- **水文警报**
  - **描述**：提供给定河流或水库的水文警报信息
- **冰现象**
  - **描述**：冰现象传感器显示河流表面受冰影响的程度，例如冰泥、浮冰或冰封
  - **备注**：并非所有水文站都提供此数据
- **挺水植被覆盖**
  - **描述**：挺水植被覆盖表示河流横截面中被生长在水面以上的植物占据的比例
  - **备注**：并非所有水文站都提供此数据，[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)
- **漂浮植被覆盖**
  - **描述**：漂浮植被覆盖表示河流横截面中被漂浮在水面上的植物覆盖的比例
  - **备注**：并非所有水文站都提供此数据，默认禁用
- **沉水植被覆盖**
  - **描述**：沉水植被覆盖表示河流横截面中被生长在水面以下的植物占据的比例
  - **备注**：并非所有水文站都提供此数据，默认禁用

## IMGW-PIB 自动化示例

**水文警报** 传感器让您可以在检测到您的河流或水库出现水文警报时做出反应。
以下是一个帮助您入门的示例。

{% include docs/paste_yaml_tip.md %}

### 自动化：创建水文警报通知

使用 **水文警报** 传感器创建包含水文警报内容和概率的持久通知。将示例中的实体 ID 替换为您站点的水文警报传感器的实体 ID。

- **触发器**：状态改变
  - **目标**：您站点的水文警报传感器
  - **从**：无警报
- **动作**：持久通知：创建持久通知
  - **标题**：`Hydrological alert!`
  - **消息**：`{{ trigger.to_state.state }}, probability {{ trigger.to_state.attributes.probability }}%`

{% details "YAML example for creating a hydrological alert notification" %}

{% example %}
automation: |
  alias: "Hydrological alert"
  triggers:
    - trigger: state
      entity_id: sensor.warta_oborniki_hydrological_alert
      from: no_alert
  actions:
    - action: persistent_notification.create
      data:
        title: "Hydrological alert!"
        message: >
          {{ trigger.to_state.state }},
          probability {{ trigger.to_state.attributes.probability }}%
{% endexample %}

{% enddetails %}

## 数据更新

**IMGW-PIB** 集成默认每 30 分钟从 IMGW-PIB API {% term polling "polling 轮询" %} 一次数据。

## 已知限制

- 该集成提供通过公开的 IMGW-PIB API 可用的水文站数据。某些水文站不在此数据中，因此集成不支持它们。
- 并非所有水文站都提供全部数据，因此各个站点的实体集合可能有所不同。

## 故障排除

{% details "The entities are unavailable" %}

### 症状：水文站的实体变为不可用

水文站的实体显示为不可用，或者 {% my logs title="**Settings** > **System** > **Logs**" %} 中包含有关连接 IMGW-PIB API 或从中检索数据的消息。

#### 描述

Home Assistant 无法访问 IMGW-PIB API，或者 API 未返回所选水文站的数据。

#### 解决方法

1. 检查 Home Assistant 是否具有可用的互联网连接。
2. 等待下一次数据更新。集成每 30 分钟自动重试一次，当 IMGW-PIB API 返回数据时，实体将再次变为可用。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
