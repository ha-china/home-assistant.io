---
description: 关于如何设置脚本以响应意图（intent）的说明。
ha_release: '0.50'
ha_domain: intent_script
---

**Intent Script** 集成允许用户配置针对意图的动作和响应。意图可以由任何支持该功能的集成触发。例如 [Alexa](/home-assistant/integrations/alexa/)（Amazon Echo）和 [Dialogflow](/home-assistant/integrations/dialogflow/)（Google Assistant）。在内部，它们也可以由[自定义句子](/home-assistant/voice_control/custom_sentences_yaml/)触发。

如果您在意图脚本中使用 LLM 并且带有参数，请确保在描述中提及这些参数及其类型。

```yaml
# Example configuration.yaml entry
intent_script:
  GetTemperature:  # Intent type
    description: Return the temperature and notify the user
    speech:
      text: We have {{ states('sensor.temperature') }} degrees
    action:
      action: notify.notify
      data:
        message: Hello from an intent!
```

在一个意图中，我们可以定义以下变量：

{% configuration %}
intent:
  description: 意图的名称。可以有多个条目。
  required: true
  type: map
  keys:
    description:
      description: 意图的描述。
      required: false
      type: string
    platforms:
      description: 实体支持的域名列表。
      required: false
      type: list
    action:
      description: 定义要为意图运行的动作。
      required: false
      type: action
    async_action:
      description: 设置为 True 可让 Home Assistant 在返回意图响应之前不等待脚本完成。
      required: false
      default: false
      type: boolean
    mode:
      description: 运行意图脚本所使用的[脚本模式](/home-assistant/docs/script/#script-modes)。使用此选项来定义意图是否可以多次并行运行。
      required: false
      default: single
      type: string
    card:
      description: 要显示的卡片。
      required: false
      type: map
      keys:
        type:
          description: 要显示的卡片类型。
          required: false
          default: simple
          type: string
        title:
          description: 要显示的卡片标题。
          required: true
          type: template
        content:
          description: 要显示的卡片内容。
          required: true
          type: template
    speech:
      description: 要返回的文本或模板。
      required: false
      type: map
      keys:
        type:
          description: 语音的类型。
          required: false
          default: plain
          type: string
        text:
          description: 要转为语音的文本。
          required: true
          type: template
{% endconfiguration %}

## 使用动作响应

当使用 `speech` 模板时，所执行动作返回的数据可以在 `action_response` 变量中使用。

```yaml
conversation:
  intents:
    EventCountToday:
      - "How many meetings do I have today"

intent_script:
  EventCountToday:
    action:
      - action: calendar.get_events
        target:
          entity_id: calendar.my_calendar
        data_template:
          start_date_time: "{{ today_at('00:00') }}"
          duration: { "hours": 24 }
        response_variable: result                     # get action response
      - stop: ""
        response_variable: result                     # and return it
    speech:
      text: "{{ action_response['calendar.my_calendar'].events | length }}"   # use the action's response
```

{% include integrations/actions.md %}
