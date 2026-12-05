---
title: "获取电价"
action: tibber.get_prices
domain: tibber
response: required
description: "获取指定日期范围内的 Tibber 每小时电价。"
---

使用此动作获取您的 Tibber 住宅的每小时电价。您可以获取今天的电价，也可以设置日期范围来获取特定时段的电价。

例如，您可以使用结果来找到运行电器的最便宜时段。

{% include actions/ui_header.md %}

要从自动化或脚本中获取电价：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Tibber: Get energy prices**。
6. 可选：设置 **Start** 和 **End** 以获取特定时段的电价。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Start:
  description: 开始获取电价的日期和时间。如果省略，默认为今天。
  required: false
End:
  description: 获取电价的截止日期和时间。如果省略，默认为今天结束。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `tibber.get_prices`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: tibber.get_prices
  data:
    start: "2024-01-01 00:00:00"
    end: "2024-01-01 23:00:00"
  response_variable: energy_prices
{% endexample %}

这将获取 2024 年 1 月 1 日的电价。

### YAML 中的选项

{% options_yaml %}
start:
  description: >
    开始获取电价的日期和时间，例如
    2024-01-01 00:00:00。如果省略，默认为今天。
  required: false
  type: string
end:
  description: >
    获取电价的截止日期和时间，例如
    2024-01-01 23:00:00。如果省略，默认为今天结束。
  required: false
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应是一个包含 `prices` 键的字典，其中为您的每个 Tibber 住宅保存一个条目。每个住宅包含一个电价条目列表，每个条目包含以下字段：

- `start_time`: 电价的开始时间，以本地时间返回。
- `price`: 该时段的总电价（包含电费和税费）。
响应的简化示例如下：

```yaml
prices:
  Nickname_Home:
    - start_time: "2023-12-09 03:00:00+02:00"
      price: 0.46914
    - start_time: "2023-12-09 03:15:00+02:00"
      price: 0.46914
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
