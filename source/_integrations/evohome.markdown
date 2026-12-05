---
description: 将 Honeywell Evohome/TCC 系统与 Home Assistant 集成的说明。
ha_release: '0.80'
ha_domain: evohome
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Evohome** {% term integration %} 将 Home Assistant 与所有_非美国_的 [Honeywell Total Connect Comfort (TCC)](https://international.mytotalconnectcomfort.com/Account/Login) 采暖/生活热水（CH/DHW）系统连接起来，例如：

- Honeywell Evohome 采暖/生活热水（CH/DHW）系统，以及
- 配备圆形温控器（Round Thermostat）的 Honeywell Mobile Access Kit

它不支持 TCC 的家庭安防功能。

它使用 [evohome-async](https://github.com/zxdavb/evohome-async) 客户端库。

要使您的系统与此集成（integration）兼容，您必须能够通过 [https://international.mytotalconnectcomfort.com/](https://international.mytotalconnectcomfort.com/) 访问它（注意其中的 'international'）。

## 配置

要设置此集成，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
evohome:
  username: "YOUR_USERNAME"
  password: "YOUR_PASSWORD"
```

{% configuration %}
username:
  description: 拥有 [TCC](https://international.mytotalconnectcomfort.com/Account/Login) 网站访问权限的用户名（电子邮件地址）。
  required: true
  type: string
password:
  description: 与上述用户名对应的密码。
  required: true
  type: string
location_idx:
  description: 如果您的登录账户可以访问多个位置（location），则用于选择要使用的位置。官方不支持同时使用多个位置。
  required: false
  type: integer
  default: 0
scan_interval:
  description: 从供应商的 Web 服务器获取更新的频率。最小间隔为 60 秒。
  required: false
  type: integer
  default: 300
{% endconfiguration %}

这是一个 IoT 云轮询集成，建议的最小 `scan_interval` 为 180 秒。测试表明这是一个安全的间隔，仅凭它本身不会导致您被供应商限速。更短的间隔几乎没有价值，因为此集成会在任何配置更改后不久自动强制刷新。

## 位置与区域

TCC 系统以_位置（location）_的形式实现，一个位置由 1-12 个_区域（zone）_以及可选的一个生活热水（DHW）控制器组成：

- 系统位置（例如一栋房子）用于 **Auto**、**AutoWithEco** 和 **Away** 等运行模式。
- 采暖区域（例如房间）用于目标温度。

### Evohome

每个采暖区域都表示为一个 **Climate** 实体（entity），它公开该区域的运行模式、当前温度和设定点。由于供应商公共 API 的限制，不支持制冷功能。

每个区域还提供一个 **Button** 实体，用于清除任何覆盖（override）并将区域恢复到 Evohome 的 **FollowSchedule** 模式。

Evohome 控制器也表示为一个 **Climate** 实体，它公开系统的当前运行模式。控制器既没有当前温度也没有设定点，但 Home Assistant 中的所有 **Climate** 实体都必须报告温度，因此该值计算为所有区域的平均值。

控制器还提供一个 **Button** 实体用于重置系统模式。这会在支持时将系统恢复到 **AutoWithReset**，不支持时恢复到 **Auto**，并将所有区域和生活热水重置为 **FollowSchedule**。

生活热水控制器表示为一个 **WaterHeater** 实体，它会报告当前温度，并且可以打开或关闭。由于供应商 RESTful API 的限制，设定点不会被报告，也无法更改。

如果存在，它还提供一个 **Button** 实体，用于清除任何生活热水覆盖并将生活热水控制器恢复到 Evohome 的 **FollowSchedule** 模式。

请注意，对日程安排（schedule）的支持是有限的。它们无法更改，也没有办法备份或恢复这些数据。有关该功能，请参阅 [evohome-async 文档](https://github.com/zxdavb/evohome-async)。

### 圆形温控器

这些系统使用互联网网关而不是 Evohome 控制器。它们通常只有一个圆形温控器，但也可以有两个。只有一个此类温控器的系统仍会显示为两个 **Climate** 实体，一个用于系统模式（Away、AutoWithEco 等），另一个用于区域设定点。

## 温度精度

请注意，TCC 设备可能以非常高的精度测量温度，但供应商 API 报告的温度会以 0.5 °C 的精度_朝_设定点方向（即向上或向下）取整；这是其他气候系统所用死区（deadband）的一种替代表示。在可能的情况下，此集成将利用较旧的供应商 API 以 0.01 °C 的精度获取当前温度。

因此，根据上述情况，Home Assistant 将以 0.5 °C 或 0.1 °C（其支持的最高精度）的精度显示/记录当前温度。

## 系统模式、区域覆盖与继承

TCC 系统最多可以支持六种不同的运行模式：**Auto**、**AutoWithEco**、**Away**、**DayOff**、**HeatingOff** 和 **Custom**。并非所有系统都支持所有模式。

区域支持三种设定点模式：**FollowSchedule**、**TemporaryOverride** 和 **PermanentOverride**，但会从其系统“继承”运行模式（实际算法比下文所述稍微复杂一些——请参阅供应商的文档）。

对于 **FollowSchedule**，区域的 `setpoint`（目标温度）是其计划目标温度及其继承模式的函数：

- **Auto** 设定点是计划温度（默认值）
- **AutoWithEco** 设定点是计划温度减去 3 °C

如果更改了区域的目标温度，则它将根据情况成为 **TemporaryOverride** 或 **PermanentOverride**。**TemporaryOverride** 会在指定的某段时间后恢复为 **FollowSchedule**。**PermanentOverride** 是一种持久性更改，直到进行后续干预为止。区域可以在两种覆盖模式之间切换，而无需更改目标温度。

对于某些系统模式，所有区域都会被强制设定一个设定点，而不管它们自身的模式如何：

- **Away** 设定点为 12 °C
- **HeatingOff** 设定点为最小值，通常为 4 °C

对于 **Away**，生活热水控制器也将被关闭。

某些位置有一个隐藏模式 **AutoWithReset**，其行为类似于 **Auto**，并将所有区域重置为 **FollowSchedule**。

在 Home Assistant 的架构中，所有这些都是通过 `HVAC_MODE` 和 `PRESET_MODE` 的组合来实现的（另请参阅下文的状态属性 `system_mode_status` 和 `setpoint_status`）。

{% include integrations/actions.md %}

## 实用的 Jinja 模板

Evohome 实体的实际运行模式可以通过其状态属性进行跟踪，其中包括一个名为 `status` 的 JSON 数据结构，用于表示当前状态。

对于系统（控制器），请查看 `system_mode_status`：

{% raw %}

```text
{% if state_attr('climate.my_home', 'status').system_mode_status.mode == "Away" %}
  The system is in Away mode
{% else %}
  The system is not in Away mode
{% endif %}
```

{% endraw %}

对于区域，则是 `setpoint_status`：

{% raw %}

```text
{{ state_attr('climate.kitchen', 'status').setpoint_status.setpoint_mode }}
```

{% endraw %}

区域将公开当前/即将到来的计划 `setpoints`：

{% raw %}

```text
{{ state_attr('climate.kitchen', 'status').setpoints.next_sp_temp }}
```

{% endraw %}

所有 Evohome 实体都可能出现故障，这些故障可以转换为传感器，或者：

{% raw %}

```text
{% if state_attr('climate.bedroom', 'status').active_faults %}
  {% if state_attr('climate.bedroom', 'status').active_faults[0].faultType == 'TempZoneActuatorLowBattery' %}
    There is a low battery
  {% endif %}
    There is a Fault!
{% else %}
  Yay, everything is OK :)
{% endif %}
```

{% endraw %}
