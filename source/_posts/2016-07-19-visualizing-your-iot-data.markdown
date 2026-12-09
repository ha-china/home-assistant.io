---
title: "可视化你的 IoT 数据"
description: "导出、处理并可视化你的 Home Assistant 数据。"
date: 2016-07-19 16:00:00 +0000
date_formatted: "July 19, 2016"
author: Fabian Affolter
author_twitter: fabaff
categories: How-To IoT-Data
og_image: /images/blog/2016-07-reporting/libreoffice-graph.png
---

<img src='/home-assistant/images/blog/2016-07-reporting/mpl-sensor.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 12px;' width='200' />

[history 组件](/home-assistant/integrations/history/)会跟踪 Home Assistant 中发生的一切。这意味着你可以访问所有已存储的关于你家的信息。我们的历史记录并不像你在系统和网络监控工具中见到的那样，是一个功能完备的图形化处理和可视化组件。目前的限制是，你只能选择某一天来可视化输出你的信息，而不能选择一个时间段。此外，也无法深入查看某个特定实体。

这篇博文将向你展示一些导出数据的方法，用于报告、可视化或对自动化规则进行进一步分析。

<!--more-->

在这篇博文中，我以我家附近的[Aare](https://en.wikipedia.org/wiki/Aare)河的水温作为示例。这些温度是通过[Swiss Hydrological Data 传感器](/home-assistant/integrations/swiss_hydrological_data)记录的，传感器的名称是 `sensor.aare`。

数据库以[SQLite 数据库](https://www.sqlite.org/index.html)的形式存储在 `<path to config dir>/.homeassistant/home-assistant_v2.db`。在所有示例中，我们将使用路径：`/home/ha/.homeassistant/home-assistant_v2.db`

如果你只是好奇数据库里存储了什么，可以使用 `sqlite3` 命令行工具，或者像[DB Browser for SQLite](https://sqlitebrowser.org/)这样的图形化工具。

存储状态的表名为 `states`。`events` 表负责存储发生的事件。因此，我们先查看 `states` 表中有多少条记录。`sqlite3` 需要知道数据库的位置。要操作你的数据库，请确保 Home Assistant 没有在运行，或者创建现有数据库的副本。建议使用副本来操作。

```bash
$ sqlite3 /home/ha/.homeassistant/home-assistant_v2.db
SQLite version 3.11.0 2016-02-15 17:29:24
sqlite> SELECT count(*) FROM states;
24659
```

让我们看一个[SQL](https://en.wikipedia.org/wiki/SQL)查询示例。这个查询将显示传感器 `sensor.aare` 在某个时间段内的所有状态。

```sql
SELECT state, last_changed FROM states
  WHERE
    entity_id = 'sensor.aare'
  AND
     last_changed BETWEEN
    '2016-07-05 00:00:00.000000' AND '2016-07-07 00:00:00.000000';
```

SQL 语句可以按照你的确切需求来编写。这意味着你可以以任何想要的方式处理数据以供进一步使用。通常，剔除某些条目（如 `Unknown` 或异常峰值）会很有意义。

如果上述查询在 DB Browser for SQLite 中执行，你就可以将传感器的图表保存为 png 文件。

<p class='img'>
  <img src='/home-assistant/images/blog/2016-07-reporting/db-browser.png' />
  使用 DB Browser for SQLite 进行可视化
</p>

你可能会问：为什么不使用 LibreOffice Calc 或其他电子表格应用来做这件事呢？由于大多数电子表格应用无法直接操作 SQLite 数据库，我们将把数据从数据库导出为[CSV](https://en.wikipedia.org/wiki/Comma-separated_values)。

```bash
sqlite3 -header -csv /home/ha/.homeassistant/home-assistant_v2.db "SELECT last_changed, state FROM states WHERE entity_id = 'sensor.aare' AND last_changed BETWEEN '2016-07-05 00:00:00.000000' AND '2016-07-07 00:00:00.000000';" > sensor.csv
```

`SELECT` 的排序被修改为先获取时间戳，再获取状态。现在我们可以将 CSV 文件导入到你选择的应用中，这里使用的是 LibreOffice Calc。

<p class='img'>
  <img src='/home-assistant/images/blog/2016-07-reporting/libreoffice-import.png' />
  导入 CSV 文件
</p>

导入之后，就可以基于现有数据创建图表了。

<p class='img'>
  <img src='/home-assistant/images/blog/2016-07-reporting/libreoffice-graph.png' />
  LibreOffice 中的图表
</p>

你也可以使用[matplotlib](https://matplotlib.org/)来生成图表，作为电子表格应用的替代方案。这是一个功能强大的 Python 2D 绘图库。借助 Python 内置的 SQLite 支持，只需几行代码即可将你的数据可视化。

```python
import sqlite3
from matplotlib import dates
import matplotlib.pyplot as plt

import homeassistant.util.dt as dt

values = []
timestamps = []

conn = sqlite3.connect('/home/ha/.homeassistant/home-assistant_v2.db')
data = conn.execute("SELECT state, last_changed FROM states WHERE "
                    "entity_id = 'sensor.aare' AND last_changed BETWEEN "
                    "'2016-07-05 00:00:00.000000' AND "
                    "'2016-07-07 00:00:00.000000'")

for x in data:
    timestamps.append(dates.date2num(dt.parse_datetime(x[1])))
    values.append(float(x[0]))

plt.plot_date(x=timestamps, y=values, fmt="r-")
plt.ylabel('Temperature')
plt.xlabel('Time line')

plt.savefig('sensor.png')
```

创建数据库连接并执行查询与前面看到的方法类似。查询的返回值被拆分为两个列表。时间戳必须转换为 matplotlib 可接受的值，然后生成图表并保存为图片。

<p class='img'>
  <img src='/home-assistant/images/blog/2016-07-reporting/mpl-sensor.png' />
  由 matplotlib 生成的传感器图表
</p>

大多数图表都相当难看，因此还需要进一步美化。如果你制作了一份包含精美图表的漂亮报告，那么 Home Assistant 社区将非常感谢你在我们的[论坛](https://community.home-assistant.io/)中分享它们。
