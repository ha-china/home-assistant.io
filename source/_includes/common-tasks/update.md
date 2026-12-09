#### 前提条件

1. [备份您的安装](/home-assistant/common-tasks/general/backups/)，并将备份和[备份应急工具包](/home-assistant/more-info/backup-emergency-kit/)存放在安全的地方。
   - 这可确保您在需要时能够[从备份恢复您的安装](/home-assistant/common-tasks/general/backups/#restoring-a-backup)。
2. 在 [Home Assistant 发布说明](/home-assistant/blog/categories/core/)中查看不向后兼容的更改。请务必查看您当前运行的版本与要升级到的版本之间的所有发布说明。使用浏览器中的搜索功能（`CTRL + f` / `CMD + f`）并搜索 **Backward-incompatible changes**。

#### 更新 Home Assistant Core

要更新 Home Assistant Core，请选择以下选项之一。

{% if page.installation == "os" %}

  {% tabbed_block %}

  - title: 使用 UI
    content: |

      1. 前往 {% my config title="**Settings**" %}。
      2. 在顶部，选择 **Home Assistant Core** 更新。
         - 故障排除：如果您没有看到更新：
           - 在右上角，选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **检查更新**。
           - 前往 {% my updates title="**Settings** > **System** > **Updates**" %}，并在那里选择更新。
      3. 要在更新前创建备份，请打开备份选项。根据您的备份设置，该选项称为 **更新前自动备份** 或 **更新前创建手动备份**。
      4. 选择 **更新**。
      5. 更新后，请检查 {% my repairs title="**Settings** > **System** > **Repairs**" %} 和 {% my logs title="**Settings** > **System** > **Logs**" %}，查看您的配置中是否存在需要处理的问题。

  - title: 使用 CLI
    content: |

      ```bash
      ha core update --backup
      ```

      _这里的_ `--backup` _标志可确保您拥有当前设置的部分备份，以备需要降级时使用。_

  {% endtabbed_block %}

{% elsif page.installation == "container" %}

  {% tabbed_block %}

  - title: Docker CLI
    content: |

      **首先拉取新容器。**

      ```bash
      docker pull {{ site.installation.container }}:stable
      ```

      **[然后您需要使用新镜像重新创建容器。](/home-assistant/installation/linux#install-home-assistant-container)**

  - title: Docker Compose
    content: |

      ```bash
      docker compose pull homeassistant
      docker compose up -d
      ```

  {% endtabbed_block %}

更新后，请检查 {% my repairs title="**Settings** > **System** > **Repairs**" %} 和 {% my logs title="**Settings** > **System** > **Logs**" %}，查看您的配置中是否存在需要处理的问题。

{% endif %}
