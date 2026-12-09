## 安装 Home Assistant Container

{% if page.installation_type != 'alternative' %}
以下说明适用于在您自行管理的容器环境中运行 {% term "Home Assistant Container" %} 的安装方式。任何兼容 [OCI](https://opencontainers.org/) 的运行时都可以使用，但本指南将重点介绍使用 Docker 进行安装。

{% note %}
此安装类型**无法使用应用**。如果您想使用应用，则需要使用其他安装类型。推荐使用 {% term "Home Assistant Operating System" %}。请查看[安装类型概览表](/home-assistant/installation/#about-installation-types)以了解各类型之间的差异。
{% endnote %}

{% important %}

<b>前提条件</b>
本指南假设您已经设置好操作系统并安装了容器运行时（如 Docker）。

如果您使用 Docker，则需要 Docker Engine 23.0.0 或更高版本。Docker _Desktop_ 无法使用；您必须使用 Docker _Engine_。

{% endimportant %}

### 平台安装

使用 Docker 安装非常简单。请调整以下命令，使得：

- `/PATH_TO_YOUR_CONFIG` 指向您希望存储配置并运行它的文件夹。请确保保留 `:/config` 部分。
- `MY_TIME_ZONE` 是一个 [tz 数据库名称](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)，例如 `TZ=America/Los_Angeles`。
- D-Bus 是可选的，但如果您计划使用[蓝牙集成](/home-assistant/integrations/bluetooth)，则是必需的。

{% endif %}

{% if page.installation_type == 'alternative' %}
  {% include installation/container/alternative.md %}
{% else %}
  {% include installation/container/cli.md %}
{% endif %}

Home Assistant Container 运行后，应可通过 `http://<host>:8123` 访问 Home Assistant（将 <host> 替换为系统的主机名或 IP 地址）。您可以继续进行初始设置。

{% include getting-started/next_step.html step="Onboarding" link="/getting-started/onboarding/" %}

### 重启 Home Assistant

如果您更改了配置，则必须重启服务器。为此您有 3 种选择。

1. 前往 {% my system_dashboard title="**Settings** > **System**" %}。在右上角，选择电源 {% icon "mdi:power" %} 图标，选择**重启 Home Assistant**，然后选择**重启**。
2. 前往 {% my tools_actions title="**Settings** > **Tools** > **Actions**" %}，选择**重启 Home Assistant** 动作(`homeassistant.restart`)，然后选择**执行动作**。
3. 从终端重启。

{% tabbed_block %}

- title: Docker CLI
  content: |

    ```bash
    docker restart homeassistant
    ```

- title: Docker Compose
  content: |

    ```bash
    docker compose restart
    ```

{% endtabbed_block %}

有关应用更改的其他方式（例如无需重启的快速重载），请参阅[重载、重启、重新启动和关闭](/home-assistant/common-tasks/general/restarting/#which-option-to-use)。

### 留出时间进行正常关闭

当容器停止或重启时，Docker 会发送 `SIGTERM`，然后在超时后强制停止容器，默认超时为 10 秒。Home Assistant 可能需要更长时间来关闭其数据库。如果它在完成之前被停止，下次启动时会记录如下警告：

```txt
Ended unfinished session
The system could not validate that the sqlite3 database at //config/home-assistant_v2.db was shutdown cleanly
```

要给关闭过程更多时间，请增加超时时间：

{% tabbed_block %}

- title: Docker CLI
  content: |

    ```bash
    docker run ... --stop-timeout 60 ...
    ```

- title: Docker Compose
  content: |

    ```yaml
    services:
      homeassistant:
        ...
        stop_grace_period: 60s
    ```

{% endtabbed_block %}

超时是一个上限，而不是延迟：一旦 Home Assistant 退出，Docker 就会继续执行。

{% note %}
此设置在容器创建时生效，因此重启现有容器会保留其创建时的超时设置。在 `compose.yaml` 中更改该值后，`docker compose up -d` 会重新创建容器，因为其配置已发生更改。如果容器未被重新创建，请使用 `docker compose up -d --force-recreate`。使用 Docker CLI 时，请移除容器并使用新选项重新运行。
{% endnote %}

### Docker compose

{% tip %}
`docker compose` 应该[已经安装](https://www.docker.com/blog/announcing-compose-v2-general-availability/)在您的系统上。如果没有，您可以[手动](https://docs.docker.com/compose/install/linux/)安装。
{% endtip %}

随着 Docker 命令变得越来越复杂，切换到 `docker compose` 可能更为合适，并且支持在故障或系统重启时自动重启。创建一个 `compose.yaml` 文件：

{% include installation/container/compose.md %}

通过运行以下命令启动：

```bash
docker compose up -d
```

Home Assistant Container 运行后，应可通过 `http://<host>:8123` 访问 Home Assistant（将 <host> 替换为系统的主机名或 IP 地址）。您可以继续进行初始设置。

{% include getting-started/next_step.html step="Onboarding" link="/getting-started/onboarding/" %}

### 暴露设备

要使用 Zigbee 或其他需要访问设备的集成，您需要将相应的设备映射到容器中。确保运行容器的用户具有访问 `/dev/tty*` 文件的正确权限，然后将设备映射添加到您的容器指令中：

{% tabbed_block %}

- title: Docker CLI
  content: |

    ```bash
    docker run ... --device /dev/ttyUSB0:/dev/ttyUSB0 ...
    ```

- title: Docker Compose
  content: |

    ```yaml
    services:
      homeassistant:
        ...
        devices:
          - /dev/ttyUSB0:/dev/ttyUSB0
    ```

{% endtabbed_block %}

### 优化

Home Assistant Container 使用替代的内存分配库 [jemalloc](http://jemalloc.net/)，以实现更好的内存管理和 Python 运行时加速。

由于所使用的 jemalloc 配置可能会在页大小大于 4K 的某些硬件（如某些特定的基于 ARM64 的 SoC）上引发问题，因此可以通过传入环境变量 `DISABLE_JEMALLOC`（任意值）来禁用它，例如：

{% tabbed_block %}

- title: Docker CLI
  content: |

    ```bash
    docker run ... -e "DISABLE_JEMALLOC=true" ...
    ```

- title: Docker Compose
  content: |

    ```yaml
    services:
      homeassistant:
      ...
        environment:
          DISABLE_JEMALLOC: true
    ```

{% endtabbed_block %}

错误消息 `<jemalloc>: Unsupported system page size` 是一个已知的迹象。
