### 运行测试版

如果您想在其他人之前测试下一个版本，可以安装测试版。

{% if page.installation == "os" %}

{% tabbed_block %}

- title: 从 UI 操作
  content: |

    1. 在 Home Assistant 中，前往 {% my updates title="**System** > **Updates**" %}。
    2. 在右上角，选择三个点 {% icon "mdi:dots-vertical" %} 菜单。
    3. 选择 **Join beta**。
    4. 前往 {% my configuration title="**Configuration**" %} 面板。
    5. 安装向您显示的更新。
       - 故障排除：如果您没有看到该通知：
         - 在右上角，选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Check for updates**。
         - 前往 {% my updates title="**System** > **Updates**" %}。
           - 选择更新通知。
           - 选择齿轮图标 {% icon "mdi:cog-outline" %}，然后将 **Visible** 设置为启用。

- title: 从 CLI 操作
  content: |

    1. 加入测试版通道。

        ```bash
        ha supervisor options --channel beta
        ```

    2. 重新加载 Home Assistant Supervisor。

        ```bash
        ha supervisor reload
        ```

    3. 将 Home Assistant Core 更新到最新的测试版。

        ```bash
        ha core update --backup
        ```

        _这里的_ `--backup` _参数可确保您当前设置有一个部分备份，以备需要降级时使用。_

{% endtabbed_block %}

{% elsif page.installation == "container" %}

```bash
docker pull {{ site.installation.container }}:beta
```

**[然后您需要使用新镜像重新创建容器。](/home-assistant/installation/linux#install-home-assistant-container)**


{% endif %}
