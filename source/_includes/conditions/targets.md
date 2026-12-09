{% comment %}
参数：
  domain       可选。示例中使用的域。默认为页面域。
  entity_type  可选。用通俗语言描述该条件接受的对象，例如
               "门传感器或电动门"。默认为"<domain> 实体"。
  example      可选。示例实体 ID。默认为"<domain>.living_room"。
{% endcomment %}
{%- assign target_domain = include.domain | default: page.domain -%}
{%- capture default_entity_type %}{{ target_domain }} 实体{% endcapture -%}
{%- assign target_entity_type = include.entity_type | default: default_entity_type -%}
{%- capture default_example %}{{ target_domain }}.living_room{% endcapture -%}
{%- assign target_example = include.example | default: default_example -%}

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 {% term entity %}、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 {{ target_entity_type }}。

- **实体**：一个特定的 {{ target_entity_type }}，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 {{ target_entity_type }}。
- **区域**：某个房间或区域中的每个 {{ target_entity_type }}。
- **楼层**：某个楼层上的每个 {{ target_entity_type }}。
- **标签**：共享某个标签的每个 {{ target_entity_type }}。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 {{ target_entity_type }}。
