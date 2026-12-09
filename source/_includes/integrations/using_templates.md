### 使用模板

对于传入的数据，值模板会将传入的 JSON 或原始数据转换为有效的载荷。
传入的载荷会连同可能的 JSON 值一起渲染，因此在渲染时，可以使用 `value_json` 来访问基于 JSON 的载荷中的属性，否则可以使用 `value` 变量来处理非 JSON 的数据。

此外，`this` 可以作为模板中的变量使用。`this` 属性指的是该实体当前的[实体状态](/home-assistant/docs/configuration/state_object)。
关于 `this` 变量的更多信息，请参阅[模板文档](/home-assistant/integrations/template/#template-and-action-variables)。

{% note %}

**使用 JSON 的值模板示例：**

给定以下载荷：

```json
{ "state": "ON", "temperature": 21.902 }
```

模板 {% raw %}`{{ value_json.temperature | round(1) }}`{% endraw %} 渲染为 `21.9`。

{% endnote %}
