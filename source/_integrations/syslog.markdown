---
description: 关于如何向 Home Assistant 添加 syslog 通知的说明。
ha_release: pre 0.7
ha_domain: syslog
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Syslog** {% term integration %} 集成允许您将 Home Assistant 的通知发送到本地 syslog。

要在您的安装中启用 syslog 通知，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
notify:
  - name: NOTIFIER_NAME
    platform: syslog
```

{% configuration %}
name:
  description: 设置可选参数 `name` 可以创建多个通知器（notifier）。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。
  required: false
  default: notify
  type: string
facility:
  description: 根据 RFC 3164 (https://tools.ietf.org/html/rfc3164) 的 facility。请查看下表中的条目。
  required: false
  default: syslog
  type: string
option:
  description: 日志选项。请查看下表中的条目。
  required: false
  default: pid
  type: string
priority:
  description: "消息的优先级：`5`（紧急）、`4`（警报）、`3`（严重）、`2`（错误）、`1`（警告）、`0`（注意）、`-1`（信息）或 `-2`（调试）。"
  required: false
  default: -1
  type: integer
{% endconfiguration %}

该表包含可在您的 `configuration.yaml` 文件中使用的值。

| facility | option | priority |
| :------- | :----- | :------- |
| kernel   | pid    | 5        |
| user     | cons   | 4        |
| mail     | ndelay | 3        |
| daemon   | nowait | 2        |
| auth     | perror | 1        |
| LPR      |        | 0        |
| news     |        | -1       |
| uucp     |        | -2       |
| cron     |        |          |
| syslog   |        |          |
| local0   |        |          |
| local1   |        |          |
| local2   |        |          |
| local3   |        |          |
| local4   |        |          |
| local5   |        |          |
| local6   |        |          |
| local7   |        |          |

有关 facility、option 和 priority 的详细信息，请参阅[维基百科文章](https://en.wikipedia.org/wiki/Syslog)和 [RFC 3164](https://tools.ietf.org/html/rfc3164)。

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。
