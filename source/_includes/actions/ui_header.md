{% if page.response == "required" %}
此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。
{% elsif page.response == "optional" %}
此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。
{% endif %}

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。{% if page.domain == "built_in" %}您填写几个选项并保存。{% else %}您选择目标对象，微调几个选项，然后保存。{% endif %} 无需 YAML 知识。
