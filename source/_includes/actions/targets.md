{% comment %}
参数：
  domain       可选。示例中使用的域。默认为页面域。
  entity_type  可选。用通俗语言描述该动作接受的对象，例如
               "Matter 锁"。默认为 "<domain> 实体"。
  example      可选。一个示例实体 ID。默认为 "<domain>.living_room"。
{% endcomment %}
{%- assign target_domain = include.domain | default: page.domain -%}
{%- capture default_entity_type %}{{ target_domain }} 实体{% endcapture -%}
{%- assign target_entity_type = include.entity_type | default: default_entity_type -%}
{%- capture default_example %}{{ target_domain }}.living_room{% endcapture -%}
{%- assign target_example = include.example | default: default_example -%}

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 {% term entity %}、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 {{ target_entity_type }} 运行动作。

- **实体**：一个特定的 {{ target_entity_type }}，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 {{ target_entity_type }}。
- **区域**：某个房间或区域中的所有 {{ target_entity_type }}。
- **楼层**：某个楼层上的所有 {{ target_entity_type }}。
- **标签**：共享某个标签的所有 {{ target_entity_type }}。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 {{ target_entity_type }}。
