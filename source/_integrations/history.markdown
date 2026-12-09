---
description: 有关如何为 Home Assistant 启用历史记录支持的说明。
ha_release: pre 0.7
ha_domain: history
related:
  - docs: /integrations/recorder/
    title: Recorder 集成
  - url: https://contributors.home-assistant.io/data/
    title: Home Assistant 贡献者网站上的数据
---

**历史记录（History）**{% term integration %}显示实体的状态随时间的变化，让您可以浏览家中发生的事情。它依赖 [Recorder](/home-assistant/integrations/recorder/) 集成来存储数据，并使用相同的数据库。如果某个实体被排除在 Recorder 之外，则该实体没有可用的历史记录。

## 在历史记录面板中查看历史

**历史记录**面板显示实体的状态随时间的变化。在您选择要查看的内容之前，该面板会保持空白。

1. 在侧边栏中，选择**历史记录**。
   - 在宽屏幕上，**来源**窗格会在左侧打开。
   - 在窄屏幕（如手机）上，选择工具栏中的**来源**{% icon "mdi:tune-variant" %}以将其打开。
2. 在**来源**窗格中，选择**添加目标**，然后选择您想查看的楼层、区域、设备、实体或标签。
3. 可选：要缩小选择范围，请使用目标下方的筛选器：
   - **类型**：仅显示所选类型的实体。例如，选择一个区域，然后在**传感器**下选择**温度**类型，以仅查看该区域中的温度传感器。
   - **集成**：仅显示由所选集成提供的实体。
   - Home Assistant 会记住您的目标和筛选器，下次打开面板时仍然生效。要移除所有内容，请选择窗格顶部的**清除筛选**{% icon "mdi:filter-variant-remove" %}。
4. 要更改时间段，请选择工具栏中的日期范围。
   - 要移动到上一个或下一个时间段，请选择日期范围旁边的箭头。
5. 可选：要放大，请在图表上拖动您想查看的部分。
   - 面板上的所有图表都会缩放到相同的时间段，因此您可以比较多个实体在同一时刻的表现。
   - 要移动时间段，或使其变短或变长，请使用面板底部栏中的滑块。您也可以在图表上横向滚动。
   - 要重新查看整个时间段，请选择**重置缩放**{% icon "mdi:restart" %}，或双击滑块。

## 从历史记录面板导出数据

1. 按照[在历史记录面板中查看历史](#viewing-history-in-the-history-panel)中的说明，选择来源和时间段。
2. 在右上角，选择**菜单**{% icon "mdi:dots-vertical" %}，然后选择**下载数据**。
   - **结果**：您的数据将以 CSV 格式导出。

## 将当前视图添加到仪表盘

要将您正在查看的图表保留在仪表盘上，请将其添加为[历史图表卡片](/home-assistant/dashboards/history-graph/)。

1. 按照[在历史记录面板中查看历史](#viewing-history-in-the-history-panel)中的说明，选择来源和时间段。
2. 在右上角，选择**菜单**{% icon "mdi:dots-vertical" %}，然后选择**将当前视图添加为卡片**。
3. 选择要添加卡片的仪表盘和视图。
   - **结果**：该卡片将显示所选实体，并覆盖与您所选时间段相同的小时数。

## 关于数据来源

默认情况下，Recorder 会保留实体的详细历史记录 10 天。较旧的详细数据会被自动清除。长期统计数据不会被清除：它们会无限期保留。最近 10 天的数据来自详细历史记录。

如果您选择的时间段超过 10 天，较旧的数据将来自{% term "long-term statistics" %}。长期统计数据会为状态类为 `measurement`、`total` 或 `total_increasing` 的传感器保存。为节省存储空间，长期统计数据仅保留每小时数值。对于这些小时，历史记录面板会显示 `measurement` 状态类传感器的每小时平均值，以及 `total` 或 `total_increasing` 状态类传感器在每小时结束时的读数。因此，这些数值可能与您在详细历史记录中看到的不同，后者显示的是按该传感器定义的采样率测量的数值。详细数据在图表上会以较深的线条显示。

<img class="no-shadow" src='/home-assistant/images/integrations/history/history-panel_including-long-term-storage.png' alt='If the chosen time frame exceeds the retention period defined in the recorder, the long term statistics table is used as a data source.'>

如果您想以完整分辨率查看更长时间段的数据，请增加 Recorder 的 [`purge_keep_days`](/home-assistant/integrations/recorder/#purge_keep_days) 选项。此选项适用于所有实体的详细历史记录，而不是单个传感器。如果增加此值，您可能需要增加设备的存储容量。

## 配置

此集成默认启用，除非您已从 {% term "`configuration.yaml`" %} 文件中禁用或移除了 [`default_config:`](/home-assistant/integrations/default_config/) 行。如果是这种情况，以下示例展示了如何手动启用此集成：

```yaml
# Basic configuration.yaml entry
history:
```

## API

历史记录信息也可以通过
[RESTful API](/home-assistant/developers/rest_api/#get-apihistory) 获取。
