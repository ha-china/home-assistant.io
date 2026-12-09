---
description: 有关如何为 Home Assistant 启用 Activity 集成的说明。
ha_release: 0.7
ha_domain: logbook
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Activity**（活动）{% term integration %} 通过按时间倒序显示家中发生的所有变化，为您提供了了解房屋历史的另一种视角。它依赖于 [Recorder](/home-assistant/integrations/recorder/) 集成来存储数据。这意味着如果 Recorder 集成被配置为使用 MySQL 或 PostgreSQL 等数据库，Activity 集成将使用该数据库而不是默认的 SQLite 数据库。

**Activity** 集成还在 {% my tools_action_history title="**设置** > **工具** > **动作历史**" %} 下提供了 [**动作历史**](/home-assistant/docs/tools/dev-tools/#action-history-tab) 标签页，其中列出了已执行的动作以及执行这些动作的对象。

## 在 Activity 面板中查看活动

**Activity** 面板显示您家中记录的变化和事件，最新的事件排在最前面。您可以将其缩小到您感兴趣的特定区域、设备或实体。

1. 在侧边栏中，选择 **Activity**。
   - 在宽屏幕上，**来源** 面板会在左侧打开。
   - 在窄屏幕（如手机）上，选择工具栏中的 **来源** {% icon "mdi:tune-variant" %} 以打开它。
2. 可选：要仅查看部分活动，请在 **来源** 面板中选择 **添加目标**，然后选择您想要查看的楼层、区域、设备、实体或标签。
3. 可选：要进一步缩小活动范围，请使用目标下方的筛选器。即使没有目标，筛选器也能正常工作。
   - **类型**：仅显示所选类型实体的活动。例如，在 **二进制传感器** 下选择 **运动** 类型，以仅查看运动活动。
   - **集成**：仅显示由所选集成提供的实体的活动。
   - **触发来源**：仅显示具有所选原因的活动，例如某个人、**自动化**、**脚本** 或 **集成**（如 HomeKit 或 Google Home）。如果某个更改是通过未与人员关联的用户账户进行的，它将被列在 **集成** 下。没有已知原因的活动会被列在 **其他** 下。
   - Home Assistant 会记住您的目标和筛选器，以便下次打开面板时使用。要移除所有这些内容，请选择面板顶部的 **清除筛选** {% icon "mdi:filter-variant-remove" %}。
4. 要更改时间段，请选择工具栏中的日期范围。
   - 要移动到上一个或下一个时间段，请选择日期范围旁边的箭头。
5. 可选：在右上角，选择 **菜单** {% icon "mdi:dots-vertical" %} 以获取更多选项：
   - **下载数据**：以 CSV 格式导出当前显示的活动。
   - **重置**：移除您的目标和筛选器，并返回默认时间段。

## 配置

此集成默认处于启用状态，除非您已从 {% term "`configuration.yaml`" %} 文件中禁用或移除了 [`default_config:`](/home-assistant/integrations/default_config/) 行。如果是这种情况，以下示例展示了如何通过将其添加到您的 {% term "`configuration.yaml`" %} 文件中来手动启用此集成：

```yaml
# Example configuration.yaml entry
logbook:
```

{% configuration %}
exclude:
  description: "要从 **Activity** 面板中隐藏的实体和域。([配置筛选器](#configure-filter))"
  required: false
  type: map
  keys:
    entities:
      description: 要从 **Activity** 面板中隐藏的实体 ID 列表。
      required: false
      type: list
    entity_globs:
      description: 匹配所列模式以从 **Activity** 面板中隐藏的实体（例如，`sensor.weather_*`）。
      required: false
      type: list
    domains:
      description: 要从 **Activity** 面板中隐藏的域列表。
      required: false
      type: list
include:
  description: "要在 **Activity** 面板中显示的实体和域。([配置筛选器](#configure-filter))"
  required: false
  type: map
  keys:
    entities:
      description: 要在 **Activity** 面板中显示的实体 ID 列表。
      required: false
      type: list
    entity_globs:
      description: 匹配所列模式以在 **Activity** 面板中显示的实体（例如，`sensor.weather_*`）。
      required: false
      type: list
    domains:
      description: 要在 **Activity** 面板中显示的域列表。
      required: false
      type: list
{% endconfiguration %}

## 配置筛选器

要缩小 **Activity** 面板中显示的内容范围，请使用 **来源** 面板，如 [在 Activity 面板中查看活动](#viewing-activity-in-the-activity-panel) 中所述。如果您想对所有用户、在所有时间都隐藏某些实体的活动，您可以在 {% term "`configuration.yaml`" %} 文件中设置筛选器。

默认情况下，**Activity** 面板使用与 [Recorder](/home-assistant/integrations/recorder/) 集成相同的筛选器。要限制 **Activity** 面板中显示哪些实体，请使用 `include` 和 `exclude` 参数。

```yaml
# Example filter to include specified domains and exclude specified entities
logbook:
  include:
    domains:
      - alarm_control_panel
      - light
    entity_globs:
      - binary_sensor.*_occupancy
  exclude:
    entities:
      - light.kitchen_light
```

{% include common-tasks/filters.md %}

### 常见筛选示例

要隐藏某些实体或域的活动，请添加 `exclude` 参数：

```yaml
# Example of excluding domains and entities from activity tracking (formerly called logbook)
logbook:
  exclude:
    entities:
      - sensor.last_boot
      - sensor.date
    entity_globs:
      - sensor.weather_*
    domains:
      - sun
```

要仅查看特定实体或域的活动，请使用 `include` 参数：

```yaml
# Example to show how to only track the activity of the listed domains and entities
logbook:
  include:
    domains:
      - sensor
      - switch
      - media_player
```

您还可以使用 `include` 列表，并通过 `exclude` 列表过滤掉某些实体或域。通常，如果您在 include 一侧定义了域，并希望过滤掉其中一些特定实体，这种方式才有意义。

```yaml
# Example of combining include and exclude configurations for activity tracking
logbook:
  include:
    domains:
      - sensor
      - switch
      - media_player
  exclude:
    entities:
      - sensor.last_boot
      - sensor.date
    entity_globs:
      - sensor.weather_*
```

### 隐藏实体和域

如果您使用 `sensor.date` 在 UI 中显示当前日期，但不希望每天在 **Activity** 面板中看到它的变化，您可以将其隐藏。要隐藏实体，请将它们添加到 `exclude` > `entities` 列表中。

要隐藏整个域的所有活动，请将其添加到 `exclude` > `domains` 列表中。例如，如果您仅在自动化中使用 `sun` 域，您可能不希望在 **Activity** 面板中看到每次日出和日落。

被隐藏的实体仍会占用数据库空间。为了节省空间，请在 [Recorder](/home-assistant/integrations/recorder/) 集成中将它们排除。

### 自定义条目

要在 **Activity** 面板中添加您自己的条目，请在自动化或脚本中使用 [**记录活动**](/home-assistant/actions/logbook.log/) 动作。

{% important %}
在不带 `domain` 或 `entity_id` 的情况下调用 `logbook.log` 动作时，条目将以 `logbook` 域添加。如果您希望这些条目显示在您的 **Activity** 面板中，请确保 `logbook` 域未被筛选掉。
{% endimportant %}

{% note %}
有些实体的变化非常频繁，以至于会填满 **Activity** 面板。Home Assistant 不会显示这些实体的活动：

- 具有测量单位、状态类（state class）或数值型设备类（device class）的传感器，例如温度或功率。
- 计数器（counter）、图像（image）和接近（proximity）实体。

{% endnote %}

{% include integrations/actions.md %}
