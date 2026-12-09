---
title: "Supervisor API 令牌弃用"
description: "如何查找并替换使用 SUPERVISOR_TOKEN 或 HASSIO_TOKEN 环境变量对 Supervisor API 的调用。"
related:
  - docs: /integrations/hassio/
    title: Home Assistant Supervisor 集成
  - docs: /integrations/command_line/
    title: 命令行集成
  - docs: /integrations/shell_command/
    title: Shell 命令集成
---

Home Assistant 不再使用 `SUPERVISOR_TOKEN`（或更早的 `HASSIO_TOKEN`）环境变量来调用 Supervisor API。对通过网络使用此令牌调用 Supervisor API 的支持将于 Home Assistant 2027.6.0 结束。此后，任何仍在这样做的内容都将停止工作。

如果您看到 **Deprecated use of the Supervisor API token**（Supervisor API 令牌的弃用用法）修复提示，说明您的 Home Assistant 中仍有内容在进行这些调用。本页面帮助您找到它并加以替换。

## 查找来源

修复提示会显示一个被调用路径的示例。要查看所有路径，请检查 Supervisor 日志：

1. 前往 {% my logs title="**设置** > **系统** > **日志**" provider="supervisor" search="Supervisor token over TCP" %}。该链接会打开 Supervisor 日志，并筛选出这些警告。
2. 查找类似下面这样的警告。每个不同的路径都会记录一条：

   ```text
   Request to /supervisor/info used Home Assistant's Supervisor token over TCP.
   ```

然后在您的配置中搜索 `SUPERVISOR_TOKEN` 和 `HASSIO_TOKEN`。这些调用通常位于[命令行](/home-assistant/integrations/command_line/)传感器或 [shell 命令](/home-assistant/integrations/shell_command/)中，通常与 `curl` 和 `http://supervisor/` 一起出现。同时也要检查这些命令运行的任何脚本。

如果您在配置中找不到它，它很可能来自某个自定义集成。请向该集成的开发者报告，并让他们参考本页面。

## 替换这些调用

使用对您有效的第一个选项。

### 使用实体

[Home Assistant Supervisor 集成](/home-assistant/integrations/hassio/)为人们过去从 Supervisor API 读取的大部分内容提供了实体。例如：

- 用于 Home Assistant Core、Supervisor、Operating System 以及每个已安装应用的[更新实体（update entity）](/home-assistant/integrations/update/)，包含已安装版本和最新版本。
- 用于每个应用的版本、CPU 和内存使用情况，以及磁盘使用情况的传感器。其中一些默认是禁用的，因此您可能需要先[启用它们](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

例如，一个检查 Mosquitto broker 应用是否有更新的命令行二进制传感器：

{% raw %}

```yaml
# Replace this
command_line:
  - binary_sensor:
      name: Mosquitto update available
      command: 'curl http://supervisor/addons/core_mosquitto/info -H "Authorization: Bearer $(printenv SUPERVISOR_TOKEN)"'
      value_template: "{{ value_json.data.update_available }}"
      payload_on: "True"
      payload_off: "False"
```

{% endraw %}

移除此传感器，改用 Mosquitto broker 更新实体。
当有可用更新时，更新实体的状态为 `on`，其 `installed_version` 和 `latest_version` 属性保存着版本信息。

### 使用动作

针对最常见的更改已有相应的动作。请在自动化或脚本中使用它们，而不是 shell 命令：

- [Supervisor 动作](/home-assistant/integrations/hassio/)，例如 `hassio.app_start`、`hassio.app_stop`、`hassio.app_restart` 和 `hassio.host_reboot`。
- [备份动作](/home-assistant/integrations/backup/)，例如 `backup.create_automatic`。
- `update.install`，用于为应用、Home Assistant Core、Supervisor 或 Operating System 安装更新。

例如，一个重启应用的 shell 命令：

```yaml
# Replace this
shell_command:
  restart_mosquitto: 'curl -X POST http://supervisor/addons/core_mosquitto/restart -H "Authorization: Bearer $(printenv SUPERVISOR_TOKEN)"'
```

可以替换为这个动作：

```yaml
action: hassio.app_restart
data:
  app: core_mosquitto
```

### 调用 Supervisor 套接字

如果没有实体或动作能满足您的需求，您仍然可以通过其 Unix 套接字直接调用 Supervisor API。套接字的路径位于 `SUPERVISOR_SOCKET` 环境变量中。通过套接字的调用不需要令牌，因此请移除 `Authorization` 请求头，并将 `http://supervisor` 替换为 `http://localhost`：

```yaml
# Replace this
shell_command:
  supervisor_reload: 'curl -X POST http://supervisor/supervisor/reload -H "Authorization: Bearer $(printenv SUPERVISOR_TOKEN)"'
```

```yaml
# With this
shell_command:
  supervisor_reload: 'curl -X POST --unix-socket "$SUPERVISOR_SOCKET" http://localhost/supervisor/reload'
```

该套接字仅对在 Home Assistant 容器内运行的命令可用，例如命令行传感器和 shell 命令。它对应用或 Home Assistant 之外的任何内容都不可用。

## 自定义集成

自定义集成应使用 Home Assistant 提供的 Supervisor 客户端（`homeassistant.components.hassio.get_supervisor_client`），而不是自行调用 Supervisor API。它已经使用了套接字。该客户端来自 [aiohasupervisor](https://github.com/home-assistant-libs/python-supervisor-client) 库。
