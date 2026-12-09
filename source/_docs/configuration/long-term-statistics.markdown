---
title: "长期统计数据"
description: "Home Assistant 会为许多传感器保存长期统计数据，例如能耗或温度，让您可以查看数月乃至数年的趋势。了解哪些传感器有统计数据、数据保留多久，以及在哪里使用它们。"
related:
  - docs: /integrations/recorder/
    title: Recorder
  - docs: /docs/tools/dev-tools/#statistics-tab
    title: Statistics tab
  - docs: /docs/energy/
    title: Energy dashboard
  - docs: /dashboards/statistics-graph/
    title: Statistics graph card
---

默认情况下，Home Assistant 会将实体的每次状态变化保存到其数据库中，并保留 10 天。对于许多传感器，它还会保存两类统计数据：每 5 分钟一次的短期统计数据，以及每小时一次的长期统计数据。短期统计数据会随状态历史一起删除。长期统计数据永远不会被自动删除。借助它们，您可以回顾数月乃至数年内的家庭能耗或温度变化。

您无需进行任何设置。Home Assistant 会自动为支持统计数据的传感器创建这两类数据。在本页中，“统计数据”指这两类数据。当仅涉及其中一类时，页面会说明是哪一类。

这两类数据都不同于 [**Statistics**](/home-assistant/integrations/statistics/) 集成。该集成是一个[辅助元素（helper）](/home-assistant/docs/configuration/helpers/)，用于创建新的传感器，例如另一个传感器在过去一小时内的平均值。

## 哪些传感器有统计数据

当满足以下所有条件时，Home Assistant 会为传感器保存统计数据：

- 传感器具有[状态类别（state class）](/home-assistant/integrations/sensor/#state-class)。提供该传感器的集成通常会设置状态类别。
- 传感器的状态是一个数字。
- 该传感器被记录。如果您[将实体从记录器（recorder）中排除](/home-assistant/integrations/recorder/#configure-filter)，Home Assistant 就不会为它保存统计数据。

只有传感器实体会以这种方式获得统计数据。其他实体（如灯或开关）则不会。

要查看传感器是否具有状态类别，请前往 {% my tools_states title="**Settings** > **Tools** > **States**" %}，并查找传感器的 `state_class` 属性。如果您自己创建的传感器（例如[模板传感器（template sensor）](/home-assistant/integrations/template/)）没有状态类别，您可以在其选项中进行设置。

## 关于短期和长期统计数据

这两类数据的区别在于 Home Assistant 保存它们的频率以及保留它们的时间：

- 短期统计数据
  - 每 5 分钟保存一次。
  - 保留时长与状态历史相同，默认为 10 天。您可以通过[记录器（recorder）](/home-assistant/integrations/recorder/)的 `purge_keep_days` 选项进行更改。
- 长期统计数据
  - 每小时保存一次，由短期统计数据计算得出。
  - 永远不会被自动删除。您可以在 [**Statistics** 选项卡](/home-assistant/docs/tools/dev-tools/#deleting-statistics)中自行删除它们。

## 统计数据包含的内容

短期和长期统计数据包含相同的值，分别对应 5 分钟或 1 小时的周期。Home Assistant 保存哪些值取决于状态类别：

- **Measurement**
  - 每个周期内的平均值、最低值和最高值。
  - 平均值按时间加权：一个持续 4 分钟不变的值，其权重是一个持续 1 分钟的值的四倍。因此，即使传感器更新不均匀，也能得到正确的平均值。
- **Measurement angle**
  - 每个周期内的平均角度，同样按时间加权。Home Assistant 计算平均值的方式确保例如 350° 和 10° 在相同时间长度下得到 0°，而不是 180°。
- **Total** 和 **Total increasing**
  - 总和：即自 Home Assistant 开始为该传感器保存统计数据以来，数值变化了多少。它看到的第一个值是起点。
  - 每个周期内的最后一个值。

对于 **Total increasing**，当数值下降时的处理方式取决于下降幅度：

- 超过 10% 的下降被视为重置，例如，仪表从零重新开始计数时。
  - 总和从原来的数值继续，因此重置不会被计为负数。
- 10% 或更小的下降不被视为重置。
  - 总和会相应减少该数值。
  - Home Assistant 可能会记录一条警告，指出传感器的状态不是严格递增的。
- 负值会被跳过，并且 Home Assistant 会记录一条警告。

对于 **Total**，总和可以上升和下降。重置的处理方式有所不同：

- 集成通过传感器的 `last_reset` 属性发出重置信号，该属性保存上次重置的时间。
  - 当 `last_reset` 发生变化时，Home Assistant 会开始一个新的周期。总和保留已累计的数值，新值从零开始计算。
- 如果传感器没有 `last_reset` 属性，Home Assistant 不会检测重置。总和会随数值上下波动。

## 统计数据的使用位置

Home Assistant 在以下地方使用统计数据：

- [能源仪表盘（Energy dashboard）](/home-assistant/docs/energy/)使用您的电、燃气和水传感器的长期统计数据。对于较短周期（大约一周或更短）的功率图表，它使用短期统计数据。
- [统计图表卡片（Statistics graph card）](/home-assistant/dashboards/statistics-graph/)显示您所选周期的统计数据。选择 **5 minutes** 时，它显示短期统计数据。选择 **Hour** 或更长时间时，它显示长期统计数据。
- [统计卡片（Statistic card）](/home-assistant/dashboards/statistic/)显示单个值，例如今天的平均温度。它结合了两类数据，因此周期的起点和终点可以是任意 5 分钟刻度，而不仅限于整点。
- [历史图表卡片（History graph card）](/home-assistant/dashboards/history-graph/)和 **History** 面板显示状态历史。对于较早的周期，当状态历史已被删除时，它们会改为显示长期统计数据。

## 关于来自集成的长期统计数据

一些 {% term integrations %} 会直接添加长期统计数据，而无需传感器，例如从您的能源供应商获取的每小时能耗。这些统计数据的 ID 中使用冒号而不是点。冒号之前的部分是集成名称，例如 Opower 集成为 `opower:`。您可以像使用传感器的统计数据一样，在能源仪表盘和统计卡片中使用它们。要找到它们，请前往 {% my developer_statistics title="**Settings** > **Tools** > **Statistics**" %}。

## 当单位或状态类别发生变化时

这两类统计数据只有在数值随时间保持可比性时才能正常工作。Home Assistant 会在每 5 分钟保存短期统计数据时进行检查。长期统计数据由短期统计数据计算得出，因此如果短期统计数据停止，长期统计数据也会停止：

- 如果传感器的单位更改为同类别的另一个单位，例如从 W 更改为 kW，统计数据会继续。
  - Home Assistant 会继续以原始单位（在此例中为 W）保存统计数据，并将新值转换为该单位。
  - [统计图表卡片（Statistics graph card）](/home-assistant/dashboards/statistics-graph/)以传感器当前的单位（在此例中为 kW）显示统计数据。
- 如果单位更改为无法转换的单位，例如从 kWh 更改为 m³，Home Assistant 会停止该传感器的统计数据，直到您修复问题。
- 如果传感器不再具有状态类别，Home Assistant 会停止其统计数据。
- 如果状态类别在 **Measurement** 和 **Measurement angle** 之间发生变化，Home Assistant 会停止该传感器的统计数据，因为它计算平均值的方式不同。当状态类别改回原样，或在您删除旧统计数据后，统计数据会继续。

在这些情况下，{% my developer_statistics title="**Settings** > **Tools** > **Statistics**" %} 中会出现一个问题，通常 {% my repairs title="**Settings** > **System** > **Repairs**" %} 中也会出现。有关如何修复，请参阅[修复统计问题](/home-assistant/docs/tools/dev-tools/#fixing-a-statistics-issue)。

## 小贴士

- 如果您删除了一个传感器，其长期统计数据仍会保留。**Statistics** 选项卡会显示问题“There is no state available for this entity.”，您可以在那里删除这些统计数据。
- 如果您更改了传感器的实体 ID，其统计数据会移动到新的实体 ID。更改传感器的名称不会影响其统计数据。
- 如果您之后将某个实体从记录器中排除，其已有的长期统计数据仍会保留。您可以在 [**Statistics** 选项卡](/home-assistant/docs/tools/dev-tools/#deleting-statistics)中删除它们。
- 要更正错误的值，例如能耗中的异常峰值，请参阅[调整统计数据](/home-assistant/docs/tools/dev-tools/#adjusting-a-statistic)。
