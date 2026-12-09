{%- assign domain = include.domain | default: page.ha_domain -%}
{%- assign domain_actions = site.actions | where: "domain", domain | sort: "action" -%}

## 动作列表

{% if domain_actions.size > 0 %}

{{ page.title }} {% term integration %} 提供以下动作。下方每个链接都会打开一个专门的页面，其中包含示例、参数以及分步的 UI 操作指南。

{% for act in domain_actions %}
- [{{ act.title }}]({{ act.url }})（`{{ act.action }}`{% if act.response == "required" %}，返回数据{% elsif act.response == "optional" %}，可返回数据{% endif %}）
    {{ act.description }}
{% endfor %}

有关所有集成中全部动作的概览，请参阅[动作参考](/home-assistant/actions/)。

{% else %}

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

{% endif %}
