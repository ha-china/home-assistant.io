---
description: 在 Home Assistant 中集成 SolarEdge 传感器的说明。
ha_release: 0.85
ha_domain: solaredge
---

**SolarEdge** {% term integration %} 集成允许您从 SolarEdge 太阳能发电系统中获取详细信息，并将其集成到您的 Home Assistant 安装中。
它提供两大主要功能：

1.  站点传感器：为您的整个站点提供实时能源数据。例如，当前功率、今日发电量和累计发电量。如果您的站点包含一个或多个 SolarEdge 电池，还会创建用于电池电量状态、功率以及每日充/放电能量的额外传感器。这需要站点 ID 和 API 密钥。
2.  组件级统计数据：检索每个逆变器、组串和组件的发电数据，并将其插入 Home Assistant 统计数据中。这对于识别性能不佳的组件非常有用。这需要站点 ID、用户名和密码。

您可以单独配置其中一项功能，也可以为同一站点同时配置两项功能。

{% include integrations/config_flow.md %}

## 站点传感器（API 密钥）

要获取安装的传感器，您需要安装的站点 ID 和 API 密钥。您可以登录 [SolarEdge 网页门户](https://monitoring.solaredge.com/) 获取这些信息。注意：如果您的门户不是英文界面，标签名称会有所不同。

1. 前往 **Admin** > **Site Access** > **Access Control** > **API Access**。
2. 选择 **Generate key**。
3. 选择 **Save**。

**API Access** 的访问权限取决于您的 SolarEdge 账户所分配的权限。如果 **Admin** 不可用，请联系您的安装商或 SolarEdge 站点管理员以获取访问权限或 API 密钥。

传感器数据每 15 分钟更新一次，以保持在每天 300 次请求的每日速率限制之内。

## 组件级统计数据（用户名和密码）

要获取详细的每个组件的发电数据，您需要：
- 一个可以访问 [SolarEdge 网页门户](https://monitoring.solaredge.com/) 及其中 **Layout** 标签页的用户名和密码。如果没有，您需要请安装商为您授予访问权限。
- 您的站点 ID，登录后可以从 URL 中获取（例如，从 `https://monitoring.solaredge.com/solaredge-web/p/site/1234/` 中获取 `1234`）。

该集成每 12 小时获取过去 7 天的发电数据，并将数据插入到统计数据中。

您可以在 {% my tools_statistics title="**Settings** > **Tools** > **Statistics**" %} 下找到创建的统计数据，搜索 `solaredge:`。

您可以使用 [`Statistic card`](/home-assistant/dashboards/statistic/) 或 [`Statistics graph card`](/home-assistant/dashboards/statistics-graph/) 在 UI 中显示它们。
您可以在自动化中使用 [`SQL`](/home-assistant/integrations/sql/) 集成来使用它们。

### 组件统计示例

#### 统计图表

一个统计图表示例，显示过去 7 天每个组件的每小时发电量。

![每个组件每小时发电量图表截图](/home-assistant/images/integrations/solaredge/hourly_production.png)

{% note %}
下面的统计 ID 仅为示例。建议改用 **SHOW VISUAL EDITOR** 按名称选择统计数据。
{% endnote %}

```yaml
chart_type: line
period: hour
type: statistics-graph
entities:
  - solaredge:1234567_100000001
  - solaredge:1234567_100000002
  - solaredge:1234567_100000003
  - solaredge:1234567_100000004
stat_types:
  - change
days_to_show: 7
title: Hourly production per module on east side
```

另一个统计图表示例，显示过去 30 天每个组件的每日发电量。
在这里更容易识别有问题的组件。

![每个组件每日发电量图表截图](/home-assistant/images/integrations/solaredge/daily_production.png)

```yaml
chart_type: line
period: day
type: statistics-graph
entities:
  - solaredge:1234567_100000001
  - solaredge:1234567_100000002
  - solaredge:1234567_100000003
  - solaredge:1234567_100000004
stat_types:
  - change
title: Daily production per module on east side
days_to_show: 30
```

#### 用于低发电量的 SQL 传感器

要识别有问题的组件，您可以使用以下内容设置 [`SQL`](/home-assistant/integrations/sql/) 集成：

{% note %}
SQL 代码中包含几个 TODO 项，供您调整阈值并根据您的太阳能安装情况选择相应的组件。在示例中，东侧的面板名称中包含 "1.1."，而西侧的面板包含 "1.2."。
{% endnote %}

名称：SolarEdge low production modules (East)

列：`problematic_modules`

查询：

```sql
SELECT * FROM (
WITH RelevantTimeRange AS (
    -- Define the start and end timestamps for "past 7 days, ignoring today"
    -- start_ts is inclusive, end_ts is exclusive
    SELECT
        strftime('%s', date('now', 'localtime', 'start of day', '-7 days')) AS period_start_ts,
        strftime('%s', date('now', 'localtime', 'start of day')) AS period_end_ts
),
ModuleProduction AS (
    -- Calculate total production for each module in the relevant time period
    SELECT
        sm.name,
        SUM(s.state) AS total_production
    FROM statistics s
    JOIN statistics_meta sm ON s.metadata_id = sm.id
    CROSS JOIN RelevantTimeRange rt
    WHERE
        sm.source = 'solaredge'
        -- TODO: Adjust this to match your setup
        AND sm.name LIKE '% 1.1.%'
        AND s.start_ts >= rt.period_start_ts
        AND s.start_ts < rt.period_end_ts
        AND s.state IS NOT NULL
    GROUP BY
        sm.name
),
AverageProduction AS (
    -- Calculate the average production across all modules that produced something
    SELECT
        AVG(mp.total_production) AS average_total_production
    FROM ModuleProduction mp
    WHERE total_production > 0
)
SELECT
    IFNULL(
        GROUP_CONCAT(
            mp.name || ' (' || printf("%.1f", (mp.total_production * 100.0 / ap.average_total_production)) || '%)',
            ', '
        ),
        ''
    ) AS problematic_modules
FROM
    ModuleProduction mp, AverageProduction ap -- Implicit cross join, AP will have 1 row
WHERE
    -- TODO: Adjust the 95% threshold if needed
    mp.total_production < (0.95 * ap.average_total_production)
    AND ap.average_total_production IS NOT NULL
    AND ap.average_total_production > 0 -- Avoid division by zero if no production at all
) AS result
```

这将生成一个带有状态的传感器。例如，`SolarEdge 1.1.13 (94.7%), SolarEdge 1.1.14 (94.2%)`

由于此 SQL 传感器会不必要地每 30 秒更新一次，请在 [SQL 集成条目页面](https://my.home-assistant.io/redirect/integration/?domain=sql) 中选择三个点，**System options**，取消勾选 **Enable polling for changes**，然后选择 **UPDATE**。

最后，创建一个自动化来更新传感器并通知您。示例：

{% note %}
请更新 SQL 传感器实体 ID 以匹配您的设置。
{% endnote %}

```yaml
alias: "Notify: Low solar production modules"
triggers:
  - trigger: time
    at: "11:00:00"
conditions: []
actions:
  - action: homeassistant.update_entity
    data:
      entity_id:
        - sensor.solaredge_low_production_modules_east
        - sensor.solaredge_low_production_modules_west
  - if:
      - condition: template
        value_template: |-
          {{ states('sensor.solaredge_low_production_modules_east') != '' or
             states('sensor.solaredge_low_production_modules_west') != '' }}
    then:
      - action: persistent_notification.create
        data:
          message: >-
            East: {{ states('sensor.solaredge_low_production_modules_east') |
            default('N/A') }}

            West: {{ states('sensor.solaredge_low_production_modules_west') |
            default('N/A') }}
          title: Low production detected on solar modules
          notification_id: solaredge_modules_low_production_alert
mode: single
```

## 已知限制

特别是针对组件统计数据：

- 该集成有意不为组件数据创建任何实体/传感器。所有数据仅在统计数据中可用。这是因为数据通常会延迟几个小时。
- 统计数据有意不频繁更新（每 12 小时一次）。如果您希望更频繁地更新，可以在自动化中调用 [`homeassistant.reload_config_entry`](/home-assistant/integrations/homeassistant/#action-reload-config-entry) 动作。

## 移除集成

{% include integrations/remove_device_service.md %}
