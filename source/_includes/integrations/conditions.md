{%- assign domain = include.domain | default: page.ha_domain -%}
{%- assign domain_conditions = site.conditions | where: "domain", domain | sort: "condition" -%}

## 条件列表

{% if domain_conditions.size > 0 %}

{{ page.title }} {% term integration %} 提供以下条件。下方每个链接都会打开一个专门的页面，其中包含示例、字段以及分步的 UI 操作演示。

{% for cnd in domain_conditions %}
- [{{ cnd.title }}]({{ cnd.url }}) (`{{ cnd.condition }}`)
    {{ cnd.description }}
{% endfor %}

要查看所有集成中每个条件的概览，请参阅[条件参考](/home-assistant/conditions/)。

{% else %}

此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅[条件参考](/home-assistant/conditions/)。

{% endif %}
