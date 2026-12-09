---
description: 适用于 Visual Studio Code 的远程 Python 调试器（debugpy）
ha_release: 0.112
ha_domain: debugpy
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**远程 Python 调试器**{% term integration %} 集成允许您在远程 Home Assistant 实例上使用 Visual Studio Code 的 Python 调试工具。

它使用 Microsoft 的 `debugpy` 库，该库是 `ptvsd` 的后继者，也是 Visual Studio Code 默认使用的库。

这对于在本地开发环境中测试更改，或连接到生产服务器调试问题非常有用。您还可以在不激活调试器的情况下加载该集成，之后通过动作注入它。这在生产系统上特别有用，因为在注入之前调试器不会影响性能。

## 前提条件

要连接到调试器，您需要在用于调试的计算机上有一个兼容 debugpy 的调试客户端。带有 Python 扩展的 Visual Studio Code 是最常见的选择。

## 配置

要启用远程 Python 调试器集成，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
debugpy:
```

默认情况下，它监听所有本地接口的 5678 端口，不等待连接，并在 Home Assistant 启动时启动。

{% configuration %}
host:
  description: 要监听的本地接口。
  required: false
  default: 0.0.0.0 (all interfaces)
  type: string
port:
  description: 要监听的端口。
  required: false
  default: 5678
  type: integer
start:
  description: "如果为 `true`，调试器将在 Home Assistant 启动时注入。将其设置为 `false`，以便使用 `debugpy.start` 动作按需注入。"
  required: false
  default: true
  type: boolean
wait:
  description: "如果为 `true`，则在启动 Home Assistant 之前等待调试器连接。当 `start` 设置为 `false` 时，此选项将被忽略。"
  required: false
  default: false
  type: boolean
{% endconfiguration %}

## 安全性

{% warning %}
任何能够访问调试器端口的人都可以在您的 Home Assistant 实例上运行任意代码。请仅在您信任的网络上启用调试器，切勿将该端口直接暴露到互联网上。
{% endwarning %}

如果您的 Home Assistant 实例位于防火墙之后，仅暴露 HTTP(S) 端口，则调试器不会受到来自外部连接的威胁。

{% include integrations/actions.md %}

## 示例

### 启动时等待连接

如果您想调试启动过程中的某些内容，请将该集成配置为首先等待连接：

```yaml
# Example configuration.yaml entry
debugpy:
  start: true
  wait: true
```

调试器在启动过程中加载得相当早，先于任何其他集成。这允许您在 `async_setup` 或类似函数中设置断点，并调试集成的加载过程。

### 监听不同的主机或端口

您可以监听不同的服务器地址或端口：

```yaml
# Example configuration.yaml entry
debugpy:
  host: localhost
  port: 6789
```

这对于多宿主服务器或仅限本地主机访问非常有用。

### Visual Studio Code 配置

将以下内容复制到 Visual Studio Code 项目 `.vscode` 子目录中的 `launch.json` 文件中，以连接到调试器。

```json
{
    // For more information, visit: https://go.microsoft.com/fwlink/?linkid=830387
    "version": "0.2.0",
    "configurations": [
        {
            // Example of attaching to local debug server
            "name": "Python: Attach Local",
            "type": "debugpy",
            "request": "attach",
            "connect": {
                "port": 5678,
                "host": "localhost",
            },
            "pathMappings": [
                {
                    "localRoot": "${workspaceFolder}",
                    "remoteRoot": "."
                }
            ],
        },
        {
            // Example of attaching to my production server
            "name": "Python: Attach Remote",
            "type": "debugpy",
            "request": "attach",
            "connect": {
                "port": 5678,
                "host": "homeassistant.local",
            },
            "pathMappings": [
                {
                    "localRoot": "${workspaceFolder}",
                    "remoteRoot": "/usr/src/homeassistant"
                }
            ],
        }
    ]
}
```

## 已知限制

- 使用调试器会增加内存占用并降低性能，即使没有客户端连接也是如此。除非确实需要，否则请避免在生产服务器上永久启用它。为了在需要之前避免这一开销，请将 `start` 选项设置为 `false`，并使用[启动动作](/home-assistant/actions/debugpy.start/)按需注入调试器。
- 调试器一旦启动，就没有再次停止它的动作。要停止它，请重启 Home Assistant。

## 移除集成

该集成通过 YAML 设置。要移除它，请从您的 {% term "`configuration.yaml`" %} 文件中删除 `debugpy` 条目，然后重启 Home Assistant。
