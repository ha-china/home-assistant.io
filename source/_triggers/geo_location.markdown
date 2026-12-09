---
title: "地理位置"
trigger: geo_location
domain: geo_location
description: "当地理位置事件（如天气警报或地震）进入或离开某个区域时触发。"
related_triggers:
  - zone.entered
  - zone.left
---

**地理位置**触发器会在来自[提供地理位置实体的集成](/home-assistant/integrations/geo_location/#integrations-that-provide-geolocation-entities)的事件（例如丛林火灾或地震）进入或离开某个区域时作出反应。这包括出现在该区域中的新事件以及从该区域消失的事件。请将其用于您家附近的真实世界事件，例如天气警报、丛林火灾或地震。

对于人员和被追踪的设备，请改用[进入区域](/home-assistant/triggers/zone.entered/)或[离开区域](/home-assistant/triggers/zone.left/)触发器。

要告诉触发器监视哪些实体，您需要输入创建这些实体的集成的来源（source），例如 `gdacs`。每个集成的来源请参阅[提供地理位置实体的集成](/home-assistant/integrations/geo_location/#integrations-that-provide-geolocation-entities)。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**地理位置**。
5. 在**来源**下，输入创建这些实体的集成的来源，例如 `nsw_rural_fire_service_feed`。
6. 在**区域**下，选择该区域。
7. 在**事件**下，选择**进入**或**离开**。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Source:
  description: 创建这些实体的集成的来源，例如 `gdacs`。
  required: true
Zone:
  description: 要监视的区域。
  required: true
Event:
  description: |
    触发器何时作出反应：

    - **进入**：当事件出现在该区域或移入该区域时。这是默认值。
    - **离开**：当事件从该区域消失或移出该区域时。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，使用 `trigger: geo_location`。一个基本示例如下：

{% example %}
trigger: |
  trigger: geo_location
  source: nsw_rural_fire_service_feed
  zone: zone.bush_fire_alert_zone
  event: enter
{% endexample %}

当新南威尔士州乡村消防局的新事件出现在丛林火灾警报区域时，此配置会作出反应。

### YAML 中的选项

{% options_yaml %}
trigger:
  description: 触发器类型。对于此触发器，使用 `geo_location`。
  required: true
  type: string
source:
  description: 创建这些实体的集成的来源。
  required: true
  type: string
zone:
  description: 要监视的区域的实体 ID。
  required: true
  type: string
event:
  description: "`enter` 在事件出现在或移入该区域时作出反应。`leave` 在事件从该区域消失或移出该区域时作出反应。"
  required: false
  default: enter
  type: string
{% endoptions_yaml %}

## 了解更多

- 地理位置实体是临时性的，因此您无法提前选择某个特定实体。这就是触发器使用来源的原因。
- 要仅对某些事件作出反应，请添加一个[模板条件](/home-assistant/conditions/template/)来检查它们的属性，例如事件的类型。[丛林火灾示例](#automation-get-a-notification-about-a-bush-fire-near-your-home)展示了具体做法。
- 有关可在模板中使用的数据，请参阅[地理位置触发器变量](/home-assistant/docs/automation/trigger-data/#geolocation-triggers)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：收到家附近丛林火灾的通知

此示例使用 [NSW Rural Fire Service Incidents](/home-assistant/integrations/nsw_rural_fire_service_feed/) 集成和一个名为 **Bush fire alert zone** 的被动区域。当该区域内报告丛林火灾时，Home Assistant 中会显示一条通知。

- **触发器**：地理位置
  - **来源**：`nsw_rural_fire_service_feed`
  - **区域**：Bush fire alert zone
  - **事件**：进入
- **条件**：模板
  - 事件类型为 `Bush Fire`。
- **动作**：创建持久通知
  - **消息**：事件名称和状态

在 {% my zones title="**设置** > **区域、标签与地理位置区域**" %} 中创建该区域，并开启**被动**。

{% details "集成和区域的 YAML 示例" %}

```yaml
geo_location:
  - platform: nsw_rural_fire_service_feed
    latitude: -36.666667
    longitude: 149.833333
    radius: 15
    categories:
      - "Emergency Warning"
      - "Watch and Act"
      - "Advice"

zone:
  - name: Bush fire alert zone
    latitude: -36.666667
    longitude: 149.833333
    radius: 15000
    passive: true
```

{% enddetails %}

{% details "自动化的 YAML 示例" %}

{% example %}
automation: |
  alias: "Bush fire alert"
  triggers:
    - trigger: geo_location
      source: nsw_rural_fire_service_feed
      zone: zone.bush_fire_alert_zone
      event: enter
  conditions:
    - condition: template
      value_template: "{{ trigger.to_state.attributes.type == 'Bush Fire' }}"
  actions:
    - action: persistent_notification.create
      data:
        title: "Bush fire alert"
        message: >
          {{ trigger.to_state.name }} - {{ trigger.to_state.attributes.status }}
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
