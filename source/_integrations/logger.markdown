---
description: 关于如何在 Home Assistant 中启用 logger 集成的说明。
ha_release: 0.8
ha_domain: logger
---

**Logger** {% term integration %} 集成允许您在 Home Assistant 中定义日志级别和过滤器。

每条日志记录的格式如下：

```txt
[timestamp] [level] [thread] [namespace] [message]
```

## YAML 配置

要在您的安装中启用 `logger` 集成，
请在 {% term "`configuration.yaml`" %} 文件中添加以下内容：

```yaml
# Example configuration.yaml entry
logger:
```

### 配置参考

{% configuration %}
  default:
    description: 默认日志级别。参见 [log_level](#log-levels)。
    required: false
    type: string
  logs:
    description: 集成及其日志级别的列表。参见 [logs](#logs)。
    required: false
    type: map
    keys:
      '&lt;component_namespace&gt;':
        description: 集成的日志命名空间。参见 [log_level](#log-levels)。
        type: string
  filters:
    description: 正则表达式日志过滤器。
    required: false
    type: map
    keys:
      '&lt;component_namespace&gt;':
        description: 集成的日志命名空间及正则表达式列表。参见 [Log Filters](#log-filters)。
        type: list
{% endconfiguration %}

### 日志级别

可能的日志严重级别，按从最严重到最不严重的顺序列出如下：

- critical
- fatal
- error
- warning
- warn
- info
- debug
- notset

如果未在 {% term "`configuration.yaml`" %} 中启用 logger 集成，则标准日志严重级别为 `warning`。
所有低于指定级别的消息都将在日志中被忽略。

### 日志（Logs）

您可以为特定组件或集成更改日志严重级别。

`configuration.yaml` 配置示例：

```yaml
logger:
  default: critical
  logs:
    # Log level for Home Assistant Core
    homeassistant.core: fatal

    # Log level for MQTT integration
    homeassistant.components.mqtt: warning

    # Log level for all python scripts
    homeassistant.components.python_script: warning

    # Individual log level for this python script
    homeassistant.components.python_script.my_new_script.py: debug

    # Log level for SmartThings lights
    homeassistant.components.smartthings.light: info

    # Log level for a custom integration
    custom_components.my_integration: debug

    # Log level for the `aiohttp` Python package
    aiohttp: error

    # Log level for both 'glances_api' and 'glances' integration
    homeassistant.components.glances: fatal
    glances_api: fatal
```

在此示例中，请注意 'glances_api' 和 'homeassistant.components.glances' 命名空间之间的区别，
两者都位于根级别。它们由不同的 API 记录。

如果您想知道自己环境中的命名空间，请在启动时检查您的日志文件。
您会看到来自 homeassistant.loader 的 INFO 日志消息，内容为 `loaded <component> from <namespace>`。
这些就是您可以用来设置 `log level` 的可用命名空间。


### 日志过滤器

针对特定服务的正则表达式日志过滤器。如果消息匹配正则表达式，则该消息将被忽略。

配置示例如下：

```yaml
# Example configuration.yaml entry
logger:
  default: info
  filters:
    # Filters out all entries containing "unable to connect" system wide
    "":
      - "unable to connect"

    # Filters out all "HTTP 429" errors for my_integration
    custom_components.my_integration:
      - "HTTP 429"
```

{% note %}
要了解更多关于正则表达式的信息，请参阅 [Python 文档](https://docs.python.org/3/library/re.html)
{% endnote %}

{% include integrations/actions.md %}

## 查看日志

查看日志的主要方式是通过 Home Assistant 用户界面。前往 {% my logs title="**Settings** > **System** > **Logs**" %} 并选择 **Home Assistant Core**。要查看完整的未格式化日志输出，请选择 **Menu** {% icon "mdi:dots-vertical" %} > **Show raw logs**。您也可以从此页面下载日志文件。

要查找消息，请使用 **Search logs**。要仅查看某些集成或级别的消息，请选择 **Filters**。这些过滤器只会改变页面的显示内容，而不会改变 Home Assistant 写入日志的内容。要更改后者，请使用[日志配置](#yaml-configuration)。有关具体步骤，以及页面如何记住您的搜索和过滤器，请参阅[查看日志](/home-assistant/common-tasks/general/logs/#viewing-the-logs)。

### 在 Home Assistant OS 上查看日志

在 {% term "Home Assistant Operating System" %} 安装中，日志不会写入配置目录中的文件。请按上述说明使用用户界面，或通过 [Home Assistant 的 SSH 应用](/home-assistant/common-tasks/os/#installing-and-using-the-ssh-app)运行以下命令：

```bash
ha core logs --follow
```

### 在 Container 安装上查看日志

对于 {% term "Home Assistant Container" %} 安装，日志信息还会写入[配置目录](/home-assistant/docs/configuration/)中名为 `home-assistant.log` 的文件。您可以使用以下命令动态跟踪它：

```bash
# Follow the log dynamically
docker logs --follow MY_CONTAINER_ID
```

或者直接读取该文件：

```bash
tail -f /config/home-assistant.log
```

如果只想依赖容器运行时的日志，并阻止 Home Assistant 写入 `home-assistant.log`，请将 `HA_DISABLE_LOG_FILE` 环境变量设置为 `1`（或 `true`）。禁用日志文件后，`/config/home-assistant.log` 将不可用，并且您无法在 Home Assistant 用户界面中启用 **Show raw logs** 或下载日志文件。
