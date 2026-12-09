## 配置检查

{% if page.installation == "os" %}

在更改配置或自动化文件后，请在重启 Home Assistant Core 之前检查配置是否有效。

### 从 UI 运行配置检查

1. 前往 {% my tools_yaml title="**Settings** > **Tools** > **YAML**" %}，在 **Check and restart** 部分中，选择 **Check configuration** 按钮。
   - 这是为了确保在重启 Home Assistant 之前没有语法错误。
   - 它会检查 {% term YAML %} 是否有效以及配置结构是否有效。
2. 如果需要进行更全面的配置检查，请[从 CLI 运行检查](#running-a-configuration-check-from-the-cli)。

### 从 CLI 运行配置检查

使用以下命令检查配置是否有效。命令行配置检查会验证 {% term YAML %} 文件，检查配置结构是否有效，以及其他一些元素。

```bash
ha core check
```

{% elsif page.installation == "container" %}

在更改配置文件后，请在重启 Home Assistant Core 之前检查配置是否有效。

_如果你的容器名称不是 `homeassistant`，请修改下面示例中的相应部分。_

运行完整检查：

```bash
docker exec homeassistant python -m homeassistant --script check_config --config /config
```

列出所有已加载的文件：

```bash
docker exec homeassistant python -m homeassistant --script check_config --files
```

查看某个集成的配置（此示例中为 [`light`](/home-assistant/integrations/light)）：

```bash
docker exec homeassistant python -m homeassistant --script check_config --info light
```

或查看所有集成的配置

```bash
docker exec homeassistant python -m homeassistant --script check_config --info all
```

你可以通过命令行获取帮助：

```bash
docker exec homeassistant python -m homeassistant --script check_config --help
```

{% endif %}
