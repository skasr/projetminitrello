document.addEventListener('alpine:init', () => {
    Alpine.data('taches', () => ({
        listeTaches: [],
        nouvelleTache: {
            titre: '',
            desc: '',
            statut: 'todo'
        },
        formEdit: {
            titre: '',
            desc: '',
            statut: ''
        },
        afficherForm: false,
        idEdit: null,
        recherche: '',
        filtre: 'all',

        init() {
            var data = localStorage.getItem('taches');
            if(data) {
                this.listeTaches = JSON.parse(data);
            }
        },

        sauver() {
            localStorage.setItem('taches', JSON.stringify(this.listeTaches));
        },

        ajouterTache() {
            var id = Date.now();
            var tache = {
                id: id,
                titre: this.nouvelleTache.titre,
                desc: this.nouvelleTache.desc,
                statut: this.nouvelleTache.statut
            };
            this.listeTaches.push(tache);
            this.sauver();
            this.nouvelleTache.titre = '';
            this.nouvelleTache.desc = '';
            this.nouvelleTache.statut = 'todo';
            this.afficherForm = false;
        },

        modifierTache(tache) {
            this.idEdit = tache.id;
            this.formEdit.titre = tache.titre;
            this.formEdit.desc = tache.desc;
            this.formEdit.statut = tache.statut;
        },

        sauvegarderModif() {
            var i = 0;
            for(i = 0; i < this.listeTaches.length; i++) {
                if(this.listeTaches[i].id == this.idEdit) {
                    this.listeTaches[i].titre = this.formEdit.titre;
                    this.listeTaches[i].desc = this.formEdit.desc;
                    this.listeTaches[i].statut = this.formEdit.statut;
                }
            }
            this.sauver();
            this.annulerEdit();
        },

        annulerEdit() {
            this.idEdit = null;
            this.formEdit.titre = '';
            this.formEdit.desc = '';
            this.formEdit.statut = '';
        },

        supprimerAvecConfirm(id) {
            var reponse = confirm('Supprimer cette tâche ?');
            if(reponse) {
                this.supprimerTache(id);
            }
        },

        supprimerTache(id) {
            var nouvelleListe = [];
            var i = 0;
            for(i = 0; i < this.listeTaches.length; i++) {
                if(this.listeTaches[i].id != id) {
                    nouvelleListe.push(this.listeTaches[i]);
                }
            }
            this.listeTaches = nouvelleListe;
            this.sauver();
        },

        changerStatut(id, statut) {
            var i = 0;
            for(i = 0; i < this.listeTaches.length; i++) {
                if(this.listeTaches[i].id == id) {
                    this.listeTaches[i].statut = statut;
                }
            }
            this.sauver();
        },

        get tachesFiltrees() {
            var resultat = [];
            var i = 0;
            
            for(i = 0; i < this.listeTaches.length; i++) {
                var t = this.listeTaches[i];
                var ok = true;
                
                if(this.recherche != '') {
                    var titre = t.titre.toLowerCase();
                    var rech = this.recherche.toLowerCase();
                    if(titre.indexOf(rech) == -1) {
                        ok = false;
                    }
                }
                
                if(this.filtre != 'all') {
                    if(t.statut != this.filtre) {
                        ok = false;
                    }
                }
                
                if(ok) {
                    resultat.push(t);
                }
            }
            
            return resultat;
        },

        compterStatut(statut) {
            var count = 0;
            var i = 0;
            for(i = 0; i < this.listeTaches.length; i++) {
                if(this.listeTaches[i].statut == statut) {
                    count = count + 1;
                }
            }
            return count;
        },

        nomStatut(statut) {
            if(statut == 'todo') {
                return 'A faire';
            }
            if(statut == 'doing') {
                return 'En cours';
            }
            if(statut == 'finished') {
                return 'Terminé';
            }
            return statut;
        }
    }))
});