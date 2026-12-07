{% comment %}
关于具有 Any/All 行为的实体条件的可复用"须知"要点。
解释如何处理不可用和未知的目标。

参数：
  entities  目标实体的复数名称，小写。例如："lights"。
            默认值："entities"。
{% endcomment %}
{%- assign entities = include.entities | default: "entities" -%}
- 处于 `unavailable` 或 `unknown` 状态的 {{ entities | capitalize }} 会被跳过。使用 **Any** 时，只要其他目标 {{ entities }} 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 {{ entities }} 都匹配，条件才通过。如果所有目标 {{ entities }} 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。
{%- comment %} 去除末尾的换行符，使该要点保持在周围列表之内。 {% endcomment -%}
