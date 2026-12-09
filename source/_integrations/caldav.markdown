---
description: 将 WebDAV 日历集成到 Home Assistant 的说明。
ha_release: '0.60'
ha_domain: caldav
related:
  - docs: /integrations/todo
    title: 待办列表集成文档
  - docs: /integrations/#to-do-list
    title: 待办列表集成列表
  - docs: /dashboards/todo-list/
    title: 待办列表卡片
  - docs: /integrations/calendar
    title: 日历
  - docs: /docs/configuration/
    title: 配置文件
---

**CalDAV** {% term integration %} 允许您将 WebDAV 日历连接到 Home Assistant，作为以下实体（entity）类型之一：

- 一个[日历](/home-assistant/integrations/calendar)实体，可根据事件名称或描述等条件，基于事件的开始或结束来触发自动化（automation）。
- 一个 [todo](/home-assistant/integrations/todo) 实体，用于跟踪待办列表中活跃项目的数量。

WebDAV 实体大约每 15 分钟更新一次。

{% include integrations/config_flow.md %}

在配置流程中，系统会要求您提供 CalDAV 服务器及其凭据。CalDAV URL 的一个示例是 `https://caldav.icloud.com/`。

此集成已在以下系统上测试通过，但任何其他符合 RFC4791 的系统应该也可以使用：

- [Baikal](https://sabre.io/baikal/)
- [iCloud Calendar](https://www.icloud.com/calendar/)
- [Nextcloud](https://nextcloud.com/)
- [Owncloud](https://owncloud.org/)
- [Synology Calendar](https://www.synology.com/en-us/dsm/feature/calendar)

## 重新配置

如果您的 CalDAV 服务器地址变更、密码更改，或者您想开启或关闭证书检查，您可以在不移除集成的情况下更新它：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 选择 **CalDAV** 集成卡片。
3. 选择该账户的三点菜单 {% icon "mdi:dots-vertical" %}，然后选择 **重新配置**。
4. 更改 **URL** 或 **验证 SSL 证书**，并再次输入 **密码**。
5. 选择 **提交**。

用户名保持不变。要使用其他账户，请重新添加该集成。

## 手动配置

您也可以通过在 {% term "`configuration.yaml`" %} 文件中添加以下部分，在 Home Assistant 中手动添加 WebDAV 日历。此方法不支持待办列表。
{% include integrations/restart_ha_after_config_inclusion.md %}

{% details "Manual configuration examples" %}

```yaml
# Example configuration.yaml entry for baikal
calendar:
  - platform: caldav
    username: john.doe@test.com
    password: !secret caldav
    url: https://baikal.my-server.net/cal.php/calendars/john.doe@test.com/default
```

```yaml
# Example configuration.yaml entry for nextcloud, calendars will be found automatically
calendar:
  - platform: caldav
    username: john.doe
    password: !secret caldav
    url: https://nextcloud.example.com/remote.php/dav
```

```yaml
# Example configuration.yaml entry for Radicale, calendars will be found automatically
calendar:
  - platform: caldav
    username: john.doe
    password: !secret caldav
    url: https://radicale.example.com/
```

```yaml
# Example configuration.yaml entry for iCloud, calendars will be found automatically
calendar:
  - platform: caldav
    username: !secret userIcloud
    password: !secret passIcloud
    url: https://caldav.icloud.com
```

使用 yaml 配置时，默认不支持全天事件。

以下示例创建符合特定搜索条件的日历实体。

```yaml
# Example configuration.yaml entry
calendar:
  - platform: caldav
    username: john.doe@test.com
    password: !secret caldav
    url: https://baikal.my-server.net/cal.php/calendars/john.doe@test.com/default
    custom_calendars:
      - name: "HomeOffice"
        calendar: "Agenda"
        search: "HomeOffice"
      - name: "WarmupFlat"
        calendar: "Agenda"
        search: "Warmup"
```

这将为名为 Agenda 的日历创建两个实体："HomeOffice" 和 "WarmupFlat"，其事件匹配 `search` 中指定的正则表达式。在自定义日历中，持续一整天的事件也会被考虑在内。

如果您使用 `custom_calendars` 选项，则只会加载这些日历。您不能在同一配置中同时使用 `calendars` 和 `custom_calendars`。

{% configuration %}
url:
  required: true
  description: 您的日历的完整 URL。
  type: string
username:
  required: false
  description: 用于身份验证的用户名。
  type: string
password:
  required: false
  description: 用于身份验证的密码。
  type: string
calendars:
  required: false
  description: 要筛选的日历列表。为空或省略表示不进行筛选；也就是说，将添加所有日历。如果使用了 `custom_calendars` 选项，则不能使用此项。
  type: list
custom_calendars:
  required: false
  description: 您想创建的任何自定义日历的详细信息。使用此项将只加载所提供的自定义日历，不会加载其他日历。
  type: list
  keys:
    name:
      required: true
      description: 您的自定义日历的名称。
      type: string
    calendar:
      required: true
      description: 要搜索的源日历。
      type: string
    search:
      required: true
      description: 根据事件的摘要、描述或位置内容筛选事件的正则表达式。
      type: string
days:
  required: false
  description: 搜索即将到来的预约的天数。
  default: 1
  type: integer
verify_ssl:
  description: 是否验证 SSL 证书。如果使用自签名证书，通常需要将其设置为 "False"。
  required: false
  type: boolean
  default: true
{% endconfiguration %}

{% enddetails %}

## 已取消的事件

CalDAV 服务器会将已取消的事件保留在日历中而不是删除它。Home Assistant 会将其排除在外：它不会出现在日历中，不会改变日历实体的状态，也不会触发[日历自动化](/home-assistant/integrations/calendar/#automation)。

## 日历事件自动化

单个日历*事件*可以驱动如下自动化：

- 在名为 *Front Yard Light* 的事件*开始*时打开灯
- 在*任何事件开始前 5 分钟*发送通知
- 在名为 *Exercise* 的事件*结束* *30 分钟后*停止媒体播放器。

有关概述，请参阅[日历自动化](/home-assistant/integrations/calendar#automation)，并阅读有关[日历触发器变量](/home-assistant/docs/automation/trigger-data/#calendar-triggers)的更多信息，了解您可以在条件或动作中使用的信息，例如事件的 `summary`、`description`、`location` 等。

## 日历实体属性

日历实体具有与下一个即将到来的单个事件相关的附加属性。

{% tip %}
使用实体状态和属性比使用日历自动化更容易出错且灵活性更低。日历实体本身可能只能跟踪一个即将到来的活跃事件，无法处理具有相同开始时间的多个事件或重叠的事件。
{% endtip %}

- **offset_reached**: 如果在事件标题中设置并被解析出来，一旦达到标题中以分钟为单位的偏移量，该属性将变为开/关。因此，标题 Very important meeting `!! -10` 会在事件开始前 10 分钟触发此属性变为开。其格式应为 `HH:MM` 或 `MM`。从 UI 配置时此属性不可用。
- **all_day**: 如果这是全天事件，则为 `True/False`。如果未找到事件，则为 `False`。
- **message**: 提取了 `search` 值后的事件标题。因此在上面的 `offset_reached` 示例中，message 将被设置为 Very important meeting
- **description**: 事件描述。
- **location**: 事件地点。
- **start_time**: 事件开始时间。
- **end_time**: 事件结束时间。

## 待办实体

todo 实体表示待办列表中未完成项目的数量。详情以及可在自动化中使用的可用动作，请参阅 [todo 集成](/home-assistant/integrations/todo)文档。

## 故障排除

{% details "iCloud" %}

您可能需要使用[应用专用密码](https://support.apple.com/en-us/102654)为 Home Assistant 生成一个新密码，以避免共享您的 iCloud 账户密码。

{% enddetails %}
