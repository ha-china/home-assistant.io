---
description: 关于如何将 Shell 命令集成到 Home Assistant 的说明。
ha_release: 0.7.6
ha_domain: shell_command
---

**Shell 命令** {% term integration %} 可以将常规的 Shell 命令暴露为动作。动作可以从[脚本]中调用，也可以在[自动化]中调用。

Shell 命令不支持驼峰式名称。请使用小写名称，并用下划线分隔单词。

请注意，Shell 命令进程会在 60 秒后终止。无法更改此行为。这是有意设计的，因为 Home Assistant 不打算管理长时间运行的外部进程。

[脚本]: /integrations/script/
[自动化]: /getting-started/automation/

## 配置

```yaml
# Example configuration.yaml entry
# Exposes action shell_command.restart_pow
shell_command:
  restart_pow: touch ~/.pow/restart.txt
```

{% configuration %}
alias:
  description: "为 Shell 命令指定一个名称（别名）作为变量，并在冒号后设置要执行的命令。例如，`alias`：`the shell command you want to execute`。"
  required: true
  type: string
{% endconfiguration %}

命令可以是动态的，使用模板来插入参数值。使用模板时，shell_command 会在更安全的环境中运行，该环境不允许任何 Shell 辅助功能，例如自动展开主目录字符（`~`）、使用管道符号（`|`）运行多个命令，或使用重定向输出的运算符（如 `>` 和 `>>`）。同样，只有第一个空格之后的内容才能由模板生成。这意味着命令名称本身不能由模板生成，必须以字面形式提供。

传递给用于激活 Shell 命令的动作的任何动作数据，都会作为变量在模板中可用。

命令的 `stdout` 和 `stderr` 输出都会被捕获，并将通过将[日志级别](/home-assistant/integrations/logger/)设置为 debug 来记录。

{% note %}
添加或编辑命令后，请重新加载 Shell 命令集成。新命令在重新加载之前不会生效，对现有命令的更改也要等到重新加载之后才会生效。你可以从 {% my tools_yaml title="**设置** > **工具** > **YAML**" %} 重新加载 Shell 命令，或通过执行 `shell_command.reload` 动作来重新加载。
{% endnote %}

## 执行与运行时环境

在运行 Home Assistant OS（HAOS）时，Shell 命令会以该容器内 root 用户的身份，在 `homeassistant` Docker 容器*内部*执行。此 root 账户与 HAOS 本身的系统 root 并不相同。

`command` 会在[配置目录](/home-assistant/docs/configuration/)内执行，该目录对应容器内的 `/config`。

主要特性：

- **工作目录：** `/config`
- **持久化存储：** 使用 `/config` 存放持久化文件。`/root` 和 `/tmp` 不是持久化的。
- **网络模式：** `host` —— 来自 shell_command 的网络访问与主机网络共享。
- **可用工具：** 仅限于容器镜像内的工具（例如 `ssh`、`curl` 和 `sh`）。
- **超时：** 超过 60 秒的命令会被停止。

在单独的 [Home Assistant Container](/home-assistant/installation/linux#install-home-assistant-container) 安装中测试命令，有助于了解有哪些工具和二进制文件可用。不过请记住，对于 Home Assistant OS 用户来说，实际的执行环境始终是受管理的 `homeassistant` 容器。

## 响应

Shell 命令会以字典形式提供动作响应，其中包含 `stdout`、`stderr` 和 `returncode`。你可以在自动化中使用 [`response_variable`](/home-assistant/docs/automation/action/#action-response-data) 根据命令结果执行操作。

{% include integrations/actions.md %}

## 示例

### 定义多个 Shell 命令

你也可以一次定义多个 Shell 命令。以下示例定义了三个不同的（互不相关的）Shell 命令。

```yaml
# Example configuration.yaml entry
shell_command:
  restart_pow: touch ~/.pow/restart.txt
  call_remote: curl http://example.com/ping
  my_script: bash /config/shell/script.sh
```

### 自动化示例

以下是一个将 Shell 命令与输入辅助元素和自动化一起使用的示例。

```yaml
# Apply value of a GUI slider to the shell_command
automation:
  - alias: "run_set_ac"
    triggers:
      - trigger: state
        entity_id: input_number.ac_temperature
    actions:
      - action: shell_command.set_ac_to_slider

input_number:
  ac_temperature:
    name: A/C Setting
    initial: 24
    min: 18
    max: 32
    step: 1

shell_command:
  set_ac_to_slider: 'irsend SEND_ONCE DELONGHI AC_{{ states("input_number.ac_temperature") }}_AUTO'
```

以下示例展示了如何在自动化中使用 Shell 命令的响应。

```yaml
# Create a ToDo notification based on file contents
automation:
  - alias: "run_get_file_contents"
    triggers:
      - ...
    actions:
      - action: shell_command.get_file_contents
        data:
          filename: "todo.txt"
        response_variable: todo_response
      - if: "{{ todo_response['returncode'] == 0 }}"
        then:
          - action: notify.send_message
            target:
              entity_id: notify.my_device
            data:
              title: "ToDo"
              message: "{{ todo_response['stdout'] }}"
        else:
          - action: notify.send_message
            target:
              entity_id: notify.my_device
            data:
              title: "ToDo file error"
              message: "{{ todo_response['stderr'] }}"


shell_command:
  get_file_contents: "cat {{ filename }}"
```

### 将 SSH 与 shell_command 配合使用

容器内的 `/root/.ssh` 目录不是持久化的。请将你的密钥存放在 `/config/.ssh` 中。

{% important %}

某些文件编辑器应用（例如 File Editor 应用）默认会隐藏以点开头的目录，如 `.ssh`。如果你看不到 `.ssh` 文件夹，请在编辑器中启用显示隐藏文件，或者改为通过 [Terminal & SSH](https://github.com/home-assistant/addons/tree/master/ssh) 应用创建和管理密钥。如果你在 `homeassistant` 容器内无法映射到 `/config/.ssh` 的位置创建了文件，SSH 会失败并提示 `Identity file ... not accessible: No such file or directory`。

{% endimportant %}

要生成新的 SSH 密钥对，请在 [Terminal & SSH 应用](https://github.com/home-assistant/addons/tree/master/ssh)中运行以下命令：

```bash
ssh-keygen -t ed25519 -f /config/.ssh/id_ed25519 -C "homeassistant"
```

这会创建两个文件：

- `id_ed25519`（私钥）
- `id_ed25519.pub`（公钥）

将公钥添加到目标系统的 `~/.ssh/authorized_keys` 文件中。

要使用你的主机指纹创建 `known_hosts` 文件，请运行：

```bash
# Replace <host> with your target hostname or IP address
ssh-keyscan -H "<host>" >> /config/.ssh/known_hosts
```

有关 `ssh-keygen` 的更多信息，请参阅 [OpenSSH 手册](https://man.openbsd.org/ssh-keygen)。

示例配置：

```yaml
# Example configuration.yaml entry
# Replace <host> with your target hostname or IP address
shell_command:
  read_remote_hostname: |
    ssh -i /config/.ssh/id_ed25519 \
      -o UserKnownHostsFile=/config/.ssh/known_hosts \
      user@<host> 'hostname'
```

这样可以确保 SSH 即使在系统更新后也使用持久化文件。
