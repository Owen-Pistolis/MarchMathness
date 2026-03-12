import json 

class Team:
    def __init__(self, name, conference, rank, adjem, adjo, adjd, wins, losses, auto, first_four, proj_reg, proj_seed):
        self.name = name,
        self.conference = conference,
        self.rank = rank
        self.adjem = adjem
        self.adjo = adjo 
        self.adjd = adjd
        self.wins = wins 
        self.losses = losses 
        self.auto = auto 
        self.first_four = first_four
        self.proj_seed = proj_seed
        self.proj_reg = proj_reg

    

class TeamEncoder(json.JSONEncoder):
    def default(self, obj):
        if isinstance(obj, Team):
            to_return = "{"
            to_return += "name:'"+obj.name[0]+"',"
            to_return += "conference:'"+obj.conference[0]+"',"
            to_return += "rank:"+str(obj.rank)+","
            to_return += "adjem:"+str(obj.adjem)+","
            to_return += "adjo:"+str(obj.adjo)+","
            to_return += "adjd:"+str(obj.adjd)+","
            to_return += "wins:"+str(obj.wins)+","
            to_return += "losses:"+str(obj.losses)+","
            to_return += "auto:"+str(obj.auto)+","
            to_return += "first_four:"+str(obj.first_four)+","
            to_return += "proj_seed:"+str(obj.proj_seed)+","
            to_return += "proj_reg:"+str(obj.proj_reg)+"}"
            return to_return