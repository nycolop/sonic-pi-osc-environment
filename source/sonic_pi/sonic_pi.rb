# Only listens for specific commands
# live_loop :foo do
# use_real_time
# a, b, c = sync "/osc*/trigger/prophet"
# synth :prophet, note: a, cutoff: b, sustain: c
# end

# Code to run in sonic pi to listen for all commands comming from script
live_loop :foo do
  use_real_time
  text = sync "/osc*/trigger/prophet"
  
  text.each do |command|
    eval command
  end
end