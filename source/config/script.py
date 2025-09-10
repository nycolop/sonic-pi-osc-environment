from pythonosc import udp_client

client = udp_client.SimpleUDPClient("127.0.0.1", 4560)

# codigo = """
# use_bpm 120

# play 60
# sleep 0.5

# play 64
# sleep 0.5

# play 67
# sleep 1
# """

# codigo = """
#     play 70
#     sleep 1
# """

codigo = """
    live_loop :hola do
        play 70
        sleep 2
    end
"""

client.send_message("/trigger/prophet", codigo)


# from pythonosc import osc_message_builder
# from pythonosc import udp_client

# sender = udp_client.SimpleUDPClient('127.0.0.1', 4560)
# sender.send_message('/trigger/prophet', [70, 100, 8])