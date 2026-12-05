---
title: "选择随机值：random"
function_name: "random"
description: "从列表中随机选择一个值。每次模板求值时都会返回不同的值。"
available_as:
  - filter
category: functional
return_type: any
limited: true
since: "0.7"
related_functions:
  - shuffle
---

`random` 过滤器从列表中随机选择一个项目。这是 Home Assistant 对内置 `random` 过滤器的重写，有一个重要区别：它会在每次模板求值时生成一个新的随机值，而不是缓存结果。

当你想为 {% term automations %} 增加变化时，这非常有用。例如，你可能想为灯光随机选择一种颜色、为 {% term notification %} 随机选择一条问候语，或者为媒体播放器随机选择一个播放列表。由于该值在每次求值时都会变化，因此每次模板运行时都会得到真正不同的结果。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ ["red", "green", "blue"] | random }}'
type: string
output: green
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
random(
    values: list,
) -> Any
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
values:
  description: >
    用于随机选择的值列表。必须至少包含一个项目。
  required: true
  type: list
{% endfunction_parameters %}

## 上下文相关的求值

与许多其他模板函数不同，`random` 是上下文相关的。这意味着结果不会在多次求值之间缓存。每次渲染模板时，都会进行一次新的随机选择。

{% example %}
template: '{{ ["morning", "afternoon", "evening"] | random }}'
title: 随机问候时段
type: string
output: afternoon
{% endexample %}

## 需要了解的信息

- 每次渲染模板时都会选取一个新的随机值，因此使用 `random` 的模板实体会经常重新求值并发生变化。
- 在单个模板中调用两次 `random` 会返回两个独立的选取结果，如果你期望得到相同的值，这可能会让你感到意外。
- 空列表会引发错误。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 随机灯光颜色

从预定义列表中为灯光随机选择一种颜色。

{% example %}
action: |
  action:
    - action: light.turn_on
      target:
        entity_id: light.living_room
      data:
        color_name: >
          {{ ["red", "blue", "green", "purple", "orange"] | random }}
{% endexample %}

### 随机通知消息

每次自动化触发时发送不同的激励消息。

{% example %}
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          {{
            [
              "Have a great day!",
              "Remember to stay hydrated!",
              "You're doing awesome!",
              "Time to stretch!"
            ] | random
          }}
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
