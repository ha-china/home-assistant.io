{%- assign domain = include.domain | default: page.ha_domain -%}
{%- assign domain_triggers = site.triggers | where: "domain", domain | sort: "trigger" -%}

## 触发器列表

{% if domain_triggers.size > 0 %}

{{ page.title }} {% term integration %} 提供以下触发器。下方每个链接都会打开一个专门的页面，其中包含示例、字段以及分步的 UI 操作指南。

{% for trg in domain_triggers %}
- [{{ trg.title }}]({{ trg.url }}) (`{{ trg.trigger }}`)
    {{ trg.description }}
{% endfor %}

要概览所有集成的全部触发器，请参阅[触发器参考](/home-assistant/triggers/)。

{% else %}

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

{% endif %}
