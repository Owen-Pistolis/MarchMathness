import requests
from bs4 import BeautifulSoup
from operator import itemgetter
import time 
import json
from Team import Team, TeamEncoder 

#Method to grab contents of entire page of teams from this year 
def scrape_kenpom(url):
    r = requests.get(url)

    soup = BeautifulSoup(r.text, 'lxml')
    teams = soup.find_all('tr')
    return teams 

#Method to grab data out of page for all the teams 
def extract_data(teams):
    teams_to_return = []
    at_large_field = []
    seeds = [0] * 16
    auto_field = []
    conferences = {}
    for team in teams:
        rank = None
        adjem = None
        adjo = None 
        adjd = None
        wins = None
        losses = None
        name = ""
        conference = ""
        facts = team.find_all('td')
        for i, fact in enumerate(facts):
            if i == 0:
                rank = int(fact.text)
            if i == 1:
                name = fact.text 
            if i == 2:
                conference = fact.text
            if i == 3:
                stats = fact.text.split('-')
                wins = int(stats[0])
                losses = int(stats[1])
            if i == 4:
                if fact.text[0] == '+':
                    adjem = float(fact.text[1:])
                else:
                    adjem = 0 - float(fact.text[1:])
            if i == 5:
                adjo = float(fact.text)
            if i == 7:
                adjd = float(fact.text)

        if rank != None and name != "" and conference != "":
            team_dict = {
                'name':name,
                'conference':conference,
                'rank':rank,
                'wins':wins,
                'losses':losses,
                'adjem':adjem,
                'adjo':adjo,
                'adjd':adjd,
            }
            #if this passes, team is projected conference champion
            if conference not in conferences:
                team_dict['auto'] = True
                if len(auto_field) < 28:
                    first_four = False
                else:
                    first_four = True 
                team_dict['first_four'] = first_four
                to_add = {
                    'name':name
                }
                conferences[conference] = name
                auto_field.append(to_add)
            #if this triggers, team is projected at large bid
            elif len(at_large_field) < 36:
                team_dict['auto'] = False 
                if len(at_large_field) < 32:
                    first_four = False
                else:
                    first_four = True 
                team_dict['first_four'] = first_four
                to_add = {
                    'name':name
                }
                at_large_field.append(to_add)
            #if this triggers, team is currently out of the field
            else:
                team_dict['auto'] = False
                team_dict['first_four'] = False 
                team_dict['proj_seed'] = None
                team_dict['proj_reg'] = None
                team_obj = Team(team_dict["name"], team_dict["conference"], team_dict["rank"], team_dict["adjem"], team_dict["adjo"], team_dict["adjd"], team_dict["wins"], team_dict["losses"], team_dict["auto"], team_dict["first_four"], team_dict["proj_reg"], team_dict["proj_seed"])
                teams_to_return.append(team_obj)
                continue
            overall_seed = len(at_large_field) + len(auto_field)

            team_dict['proj_seed'] = get_tourney_seed(overall_seed)
            #print("Tourney Seed: " + str(team_object['proj_seed']))
            if team_dict['proj_seed'] is not None:
                team_dict['proj_reg'] = get_tourney_region(team_dict['proj_seed'], seeds)
                key = int(team_dict['proj_seed']) - 1
                seeds[key] = seeds[key] + 1
            team_obj = Team(team_dict["name"], team_dict["conference"], team_dict["rank"], team_dict["adjem"], team_dict["adjo"], team_dict["adjd"], team_dict["wins"], team_dict["losses"], team_dict["auto"], team_dict["first_four"], team_dict["proj_reg"], team_dict["proj_seed"])
            teams_to_return.append(team_obj)
    return teams_to_return

def add_teams_to_firebase(teams):
    to_write = json.dumps(teams, cls=TeamEncoder)
    f = open("teams.json", "w")
    f.write(to_write)
    f.close()
def get_tourney_region(seed, seeds):
    key = seed - 1 
    region = None
    if seed == 11 or seed == 16:
        if seeds[key] == 2 or seeds[key] == 5:
            region = 2
        elif seeds[key] == 3 or seeds[key] == 4:
            region = 3
        else:
            region = seeds[key]
    else:
        #print("Key: " + str(key))
        region = seeds[key]
    return region
    
def get_tourney_seed(rank):
    if rank < 41:
        return int((rank-1)/4)+1
    elif rank > 40 and rank < 47:
        return 11
    #need to handle 11 seeds
    elif rank > 46 and rank < 63:
        return int((rank-3)/4 + 1)
    else:
        return 16

    # print("Tourney Seed: " + str(rank) + " / 4 + 1")
    # return int((rank-1) / 4) + 1   
#Method to add teams to Firebase DB 

#Main
def main():
    # Use the application default credentials
    # cred = credentials.Certificate('service_account.json')
    # firebase_admin.initialize_app(cred, {
    # 'projectId': project_id,
    # })

    print("Got DB Ref")
    url = "https://kenpom.com"
    data = scrape_kenpom(url)
    teams = extract_data(data)
    print("Got all the data")
    region_dict = {
        0:"Midwest",
        1:"East",
        2:"South",
        3:"West"
    }
    # add_teams_to_firebase(teams)
    # print("Teams added to firebase")
    for i, team in enumerate(teams):
        if team.proj_seed != None:
            region = region_dict[team.proj_reg]
            if team.auto:
                champ = " Champions"
            else:
                champ = ""
            print(str(team.proj_seed) + " seed in " + region + " Region: " + str(team.name[0]) + " (" + str(team.conference[0]) + " " + champ)
            time.sleep(2)

main()