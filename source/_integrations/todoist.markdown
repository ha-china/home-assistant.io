---
description: 将 Todoist 集成到 Home Assistant 的说明。
ha_release: 0.54
ha_domain: todoist
related:
  - docs: /integrations/todo
    title: 待办事项列表集成文档
  - docs: /integrations/#to-do-list
    title: 待办事项列表集成列表
  - docs: /dashboards/todo-list/
    title: 待办事项列表卡片
  - docs: /dashboards/dashboards/
    title: Managing dashboards
  - docs: /integrations/calendar/
    title: 日历
  - url: https://todoist.com
    title: Todoist 项目
---

此 {% term integration %} 允许您将 [Todoist 项目](https://todoist.com) 作为 [todo](/home-assistant/integrations/todo/) 或 [calendar](/home-assistant/integrations/calendar/) 实体（entity）进行连接。所有任务大约每分钟更新一次。


如果您在该项目中有到期任务，则 {% term calendar %} 实体将处于 `on` 状态。如果项目中的所有任务都已完成，或者项目根本没有任何任务，则它将处于 `off` 状态。

## 前提条件

您需要确定您的 Todoist API 令牌。前往 [Todoist 设置页面的 **Integrations** > **Developer** 部分](https://todoist.com/app/settings/integrations/developer)，在页面底部找到标记为 **API token** 的部分。复制该令牌并在您的配置文件中使用它。

{% include integrations/config_flow.md %}

## 自定义项目

您可以使用 {% term "`configuration.yaml`" %} 手动配置 Todoist 日历（仅限）集成，它可以指定与您设置的条件相匹配的“自定义”项目。您应该优先使用上述通过 UI 配置 Todoist 的说明。

{% details "手动自定义项目配置" %}

{% configuration %}
token:
  description: 用于授权 Home Assistant 访问您的项目的 API 令牌。上文中有关于它的更多信息。
  required: true
  type: string
custom_projects:
  description: 您想要创建的任何“自定义”二进制传感器项目的详细信息。
  required: false
  type: list
  keys:
    name:
      description: 您的自定义项目的名称。仅当您指定要创建自定义项目时才需要。
      required: true
      type: string
    due_date_days:
      description: 仅包含在此天数内到期的任务。如果您没有任何设置了到期日期的任务，则不会返回任何内容。
      required: false
      type: integer
    include_projects:
      description: 仅包含这些项目中的任务。所有其他项目中的任务将被忽略。
      required: false
      type: list
    labels:
      description: 仅包含至少具有这些标签之一的任务（也就是说，这相当于一个 `or` 语句）。
      required: false
      type: list
{% endconfiguration %}

下面是一个更高级的 {% term "`configuration.yaml`" %} 示例：

```yaml
# Example configuration.yaml entry
calendar:
  - platform: todoist
    token: YOUR_API_TOKEN
    custom_projects:
      - name: 'All Projects'
      - name: 'Due Today'
        due_date_days: 0
      - name: 'Due This Week'
        due_date_days: 7
      - name: 'Math Homework'
        labels:
          - Homework
        include_projects:
          - Mathematical Structures II
          - Calculus II
```

如您所见，这里有 4 个自定义项目：

- 一个包含此账户上*所有*任务的项目。

- 一个包含此账户上今天到期的*所有*任务的项目。

- 一个包含此账户上未来一周内到期的*所有*任务的项目。

- 一个包含带有“Homework”标签的所有内容的项目，仅考虑 2 个项目。

您可以混合搭配这些属性来创建各种自定义项目。您甚至可以使用 [IFTTT](https://ifttt.com/todoist) 创建带有特定标签的任务，然后让 Home Assistant 在带有该标签的任务到期时执行某种自动化。

Home Assistant 会尽力[确定每个项目中“最”重要的任务](https://github.com/home-assistant/home-assistant/blob/master/homeassistant/components/todoist/calendar.py)，而正是该任务的状态会被报告。您可以通过 `all_tasks` 数组访问其他即将到期的任务（见下文）。

{% enddetails %}

## 待办事项列表实体

有关如何管理 Todoist 待办事项列表中的项目（包括创建和删除待办事项的动作）的详细信息，请参阅 [todo](/home-assistant/integrations/todo/) 集成。

Todoist 已完成的待办事项在 Home Assistant 中不可见，因为 Todoist REST API 不会返回它们。将待办事项标记为已完成实际上就是将其从 Home Assistant 中删除，不过已完成的任务在 Todoist UI 中仍然可见。

## 日历实体属性

 - **offset_reached**: 未使用。

 - **all_day**: 如果报告的任务没有到期日期，则为 `True`。如果设置了到期日期，则为 `False`。

 - **message**: 此项目中即将到来的“最重要”任务的标题。

 - **description**: 指向 Todoist 网站上该任务的 URL。

 - **location**: 未使用。

 - **start_time**: Todoist 集成上次更新的时间。通常在最后一分钟内。

 - **end_time**: 任务到期的时间。

- **all_tasks**: 此项目中所有任务的列表，按从最重要到最不重要的顺序排序。

- **priority**: Todoist 报告的此任务的优先级。1 表示最低优先级，4 表示最高优先级。请注意，这与 Todoist 应用中的显示方式**相反**！

- **task_comments**: 添加到此任务的任何评论。

- **task_labels**: 与此任务关联的所有标签。

- **overdue**: 报告的任务是否已超过其到期日期。

- **due_today**: 报告的任务是否今天到期。

{% include integrations/actions.md %}
